import { Router } from 'express'
import { validate } from '../../middlewares/validate.js'
import * as controller from './dashboard.controller.js'

const router = Router()

router.get('/summary', controller.summary)
router.get('/calendar', controller.calendar)
router.get('/reminders', controller.reminders)
router.patch(
  '/reminders/:reminderId/read',
  validate({ params: controller.reminderIdParamSchema }),
  controller.readReminder,
)
router.post('/reminders/read-all', controller.readAllReminders)

export default router

