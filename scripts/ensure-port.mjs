import net from 'node:net'

const rawPort = process.argv[2]
const port = Number(rawPort)

if (!rawPort || !Number.isInteger(port) || port < 1 || port > 65535) {
  console.error('Kullanım: node scripts/ensure-port.mjs <port>')
  process.exit(1)
}

function checkListen(host) {
  return new Promise((resolve, reject) => {
    const server = net.createServer()
    server.unref()

    server.once('error', (err) => {
      reject(err)
    })

    server.listen({ port, host }, () => {
      server.close(() => resolve())
    })
  })
}

async function main() {
  try {
    await checkListen('localhost')
  } catch (err) {
    const code = err && typeof err === 'object' && 'code' in err ? String(err.code) : 'UNKNOWN'
    console.error(`\n[PORT HATASI] ${port} portu kullanılamıyor (${code}).`)
    console.error(
      port === 3000
        ? 'Nuxt frontend yalnızca 3000 portunu kullanmalıdır (3001 portuna otomatik geçiş engellendi).'
        : 'Express API yalnızca 3001 portunu kullanmalıdır.'
    )
    console.error(`Portu kullanan süreci görmek için: netstat -ano | findstr ":${port}"\n`)
    process.exit(1)
  }
}

main()
