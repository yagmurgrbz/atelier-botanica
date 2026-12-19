import 'dotenv/config'
import { createApp } from './app'

const port = Number(process.env.API_PORT || 3001)
const app = createApp()

app.listen(port, () => {
  console.log(`Atelier Rebul Catalog API listening on http://localhost:${port}/api`)
})
