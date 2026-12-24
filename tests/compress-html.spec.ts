import { beforeAll, describe, expect, it, vi } from 'vitest'
import { gunzipSync } from 'node:zlib'

interface Response {
  body: string | Uint8Array
  headers?: Record<string, string>
}
type Hook = (response: Response, context: { event: unknown }) => void

let render: Hook

beforeAll(async () => {
  vi.stubGlobal('defineNitroPlugin', (setup: unknown) => setup)
  const plugin = (await import('../server/plugins/compress-html')).default as unknown as (app: unknown) => void
  plugin({ hooks: { hook: (_name: string, hook: Hook) => (render = hook) } })
})

function run(path: string): Response {
  const response: Response = { body: '<h1>Sayfa</h1>' }
  render(response, { event: { path, node: { req: { headers: { 'accept-encoding': 'gzip, br' } } } } })
  return response
}

describe('HTML sıkıştırma', () => {
  it('normal sayfayı gzip ile gönderir', () => {
    const response = run('/about')
    expect(response.headers?.['content-encoding']).toBe('gzip')
    expect(gunzipSync(response.body as Uint8Array).toString()).toBe('<h1>Sayfa</h1>')
  })

  it('hata sayfasının iç çizimini sıkıştırmaz (404 tarayıcıda boş kalıyordu)', () => {
    const response = run('/__nuxt_error?statusCode=404')
    expect(response.body).toBe('<h1>Sayfa</h1>')
    expect(response.headers).toBeUndefined()
  })
})
