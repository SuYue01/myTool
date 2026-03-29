import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'
import { env } from './config/env.js'
import { errorHandler } from './middlewares/error-handler.js'
import { notFoundHandler } from './middlewares/not-found.js'
import apiRouter from './routes/index.js'

const app = express()
const corsOrigin =
  env.CORS_ORIGIN === '*'
    ? true
    : env.CORS_ORIGIN.split(',')
        .map((item) => item.trim())
        .filter(Boolean)

app.use(helmet())
app.use(
  cors({
    origin: corsOrigin,
    credentials: true,
  }),
)
app.use(morgan(env.NODE_ENV === 'development' ? 'dev' : 'combined'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (_req, res) => {
  res.json({
    message: 'Job Tracker backend is running',
  })
})

app.use('/api/v1', apiRouter)
app.use(notFoundHandler)
app.use(errorHandler)

export default app

