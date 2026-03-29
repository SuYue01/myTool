import { Router } from 'express'
import { authenticate } from '../../middlewares/auth.js'
import { validate } from '../../middlewares/validate.js'
import * as controller from './auth.controller.js'
import { loginSchema, registerSchema } from './auth.schema.js'

const router = Router()

router.post('/register', validate({ body: registerSchema }), controller.register)
router.post('/login', validate({ body: loginSchema }), controller.login)
router.get('/me', authenticate, controller.me)

export default router

