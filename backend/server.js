import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import authRouter from './src/routes/auth.js'
import usersRouter from './src/routes/users.js'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import path from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
dotenv.config({ path: path.join(__dirname, '.env') })

const app = express()
const allowedOrigins = (process.env.CORS_ORIGINS || '*').split(',')
app.use(cors({ origin: (origin, cb) => {
  if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) return cb(null, true)
  return cb(new Error('Not allowed by CORS'))
}, credentials: false }))
app.use(helmet())
app.use(express.json({ limit: '100kb' }))
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))
app.use(rateLimit({ windowMs: 60 * 1000, max: 100 }))

app.get('/', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', authRouter)
app.use('/api/users', usersRouter)

// centralized error handler
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  const status = err.status || 500
  res.status(status).json({ message: err.message || 'Internal Server Error' })
})

const PORT = process.env.PORT || 5000

async function start() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/geeksynergy'
  if (!mongoUri) throw new Error('MONGODB_URI missing')
  await mongoose.connect(mongoUri, { autoIndex: true })
  const server = app.listen(PORT, () => console.log(`Server running on :${PORT}`))

  // graceful shutdown
  const shutdown = async (signal) => {
    console.log(`\n${signal} received, closing...`)
    await mongoose.connection.close()
    server.close(() => process.exit(0))
  }
  process.on('SIGINT', () => shutdown('SIGINT'))
  process.on('SIGTERM', () => shutdown('SIGTERM'))
}

start().catch((err) => {
  console.error('Failed to start server', err)
  process.exit(1)
})


