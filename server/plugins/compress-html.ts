import { gzipSync } from 'node:zlib'

// Derlenmiş dosyalar önceden sıkıştırılır; sunucuda üretilen HTML ise burada gzip ile gönderilir.
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:response', (response, { event }) => {
    const accepts = String(event.node.req.headers['accept-encoding'] ?? '')
    if (import.meta.prerender || typeof response.body !== 'string' || !accepts.includes('gzip')) return
    response.body = gzipSync(response.body)
    response.headers = { ...response.headers, 'content-encoding': 'gzip', vary: 'Accept-Encoding' }
  })
})
