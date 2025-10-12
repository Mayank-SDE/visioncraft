import Fastify from 'fastify'
import cors from '@fastify/cors'
import multipart from '@fastify/multipart'
import { projectsRoutes } from './routes/projects.js'
import { uploadsRoutes } from './routes/uploads.js'
import { jobsRoutes } from './routes/jobs.js'

const app = Fastify({ logger: true })

// Build allowlist from env or use safe defaults for Vite dev
const ALLOWLIST = (process.env.CORS_ORIGIN?.split(',').map(s => s.trim()).filter(Boolean))
  ?? ['http://localhost:5173','http://127.0.0.1:5173','http://localhost:4173']

await app.register(cors, {
  origin: (origin, cb) => {
    // no Origin = non-browser or same-origin – allow
    if (!origin) return cb(null, true)
    if (ALLOWLIST.includes(origin)) return cb(null, true)
    cb(new Error('CORS: origin not allowed'), false)
  },
  methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization','X-Requested-With'],
  exposedHeaders: ['Content-Length'],
  credentials: true,
  // handle preflight automatically and reply 204
  preflightContinue: false,
  optionsSuccessStatus: 204,
})

// keep this after CORS
await app.register(multipart, { limits: { fileSize: 1024 * 1024 * 1024 } })

await app.register(projectsRoutes, { prefix: '/v1/projects' })
await app.register(uploadsRoutes,  { prefix: '/v1/uploads' })
await app.register(jobsRoutes,     { prefix: '/v1/jobs' })

const port = Number(process.env.PORT ?? 8089)
app.listen({ port, host: '0.0.0.0' })
