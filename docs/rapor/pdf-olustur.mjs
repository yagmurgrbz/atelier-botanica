// Raporu PDF'e çevirir (Edge veya Chrome gerekir).
//   node docs/rapor/pdf-olustur.mjs                          -> ad/numara boş (depoda tutulan kopya)
//   node docs/rapor/pdf-olustur.mjs "Ad Soyad" "123456789"   -> *_teslim.pdf (Git dışında)
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const [name, number] = process.argv.slice(2)

const browser = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome'
].find((path) => path && existsSync(path))
if (!browser) throw new Error('Edge/Chrome bulunamadı; BROWSER_PATH ile yolunu verin.')

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const html = readFileSync(join(here, 'rapor.html'), 'utf8')
  .replace('{{AD}}', name ? escape(name) : '……………………')
  .replace('{{NO}}', number ? escape(number) : '……………………')

const work = mkdtempSync(join(tmpdir(), 'rapor-'))
const source = join(work, 'rapor.html')
writeFileSync(source, html)
const output = join(here, `Atelier_Botanica_Proje_Raporu${name ? '_teslim' : ''}.pdf`)

execFileSync(browser, [
  '--headless=new',
  '--disable-gpu',
  '--no-pdf-header-footer',
  `--user-data-dir=${join(work, 'profile')}`,
  `--print-to-pdf=${output}`,
  pathToFileURL(source).href
], { stdio: 'ignore' })

const pages = (readFileSync(output, 'latin1').match(/\/Type\s*\/Page(?![s\w])/g) ?? []).length
try {
  rmSync(work, { recursive: true, force: true })
} catch {
  // Tarayıcı profil dosyalarını kısa süre kilitli tutabilir; geçici klasör sonra temizlenir.
}
console.log(`${output}\nSayfa sayısı: ${pages}`)
if (pages > 2) process.exitCode = 1
