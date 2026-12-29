import { Router } from 'express';
import * as notificationController from '../controllers/notification.controller.js';

const router = Router();

router.get('/', notificationController.listNotifications);
router.patch('/read-all', notificationController.markAllRead);
router.patch('/:id/read', notificationController.markRead);
router.post('/internal/send-email', notificationController.sendInternalEmail);

export default router;
