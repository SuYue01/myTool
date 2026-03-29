import { Router } from 'express'
import { validate } from '../../middlewares/validate.js'
import * as controller from './record.controller.js'
import {
  idParamSchema,
  listRecordQuerySchema,
  recordPayloadSchema,
  updateStatusSchema,
} from './record.schema.js'

const router = Router()

router.get('/', validate({ query: listRecordQuerySchema }), controller.list)
router.post('/', validate({ body: recordPayloadSchema }), controller.create)
router.get('/:id/timeline', validate({ params: idParamSchema }), controller.timeline)
router.post('/:id/duplicate', validate({ params: idParamSchema }), controller.duplicate)
router.get('/:id', validate({ params: idParamSchema }), controller.detail)
router.put(
  '/:id',
  validate({
    params: idParamSchema,
    body: recordPayloadSchema,
  }),
  controller.update,
)
router.patch(
  '/:id/status',
  validate({
    params: idParamSchema,
    body: updateStatusSchema,
  }),
  controller.patchStatus,
)
router.delete('/:id', validate({ params: idParamSchema }), controller.remove)

export default router

