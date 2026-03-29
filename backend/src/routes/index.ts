import { Router } from 'express'
import authRoutes from '../modules/auth/auth.routes.js'
import dashboardRoutes from '../modules/dashboard/dashboard.routes.js'
import recordRoutes from '../modules/records/record.routes.js'
import { authenticate } from '../middlewares/auth.js'

const router = Router()

router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  })
})

router.use('/auth', authRoutes)
router.use('/records', authenticate, recordRoutes)
router.use('/dashboard', authenticate, dashboardRoutes)

export default router

