import express from 'express'
import cors from 'cors'
import { catalogRouter } from './routes/catalogRoutes'
import { errorHandler, notFoundHandler } from './middleware/errorHandler'

export function createApp(corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:3000'): express.Express {
  const app = express()

  app.use(
    cors({
      origin: corsOrigin.split(',').map((item) => item.trim()),
      methods: ['GET', 'OPTIONS'],
      credentials: false
    })
  )
  app.use(express.json())

  app.use('/api', catalogRouter)

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
