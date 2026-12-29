import { Router } from 'express';
import { validateRequest } from '@hiresense/backend-shared';
import * as authController from '../controllers/auth.controller.js';
import {
  registerSchema,
  loginSchema,
  refreshSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  updateProfileSchema,
  assignCompanySchema,
  createCompanyUserSchema,
} from '../validators/auth.validator.js';

const router = Router();

router.post('/register', validateRequest(registerSchema), authController.register);
router.post('/login', validateRequest(loginSchema), authController.login);
router.post('/refresh', validateRequest(refreshSchema), authController.refresh);
router.post('/logout', authController.logout);
router.post('/forgot-password', validateRequest(forgotPasswordSchema), authController.forgotPassword);
router.post('/reset-password', validateRequest(resetPasswordSchema), authController.resetPassword);
router.get('/me', authController.getMe);
router.patch('/me', validateRequest(updateProfileSchema), authController.updateMe);

// Internal endpoints for company-service inter-service calls
router.post('/internal/users', validateRequest(createCompanyUserSchema), authController.createCompanyUser);
router.patch('/internal/users/:userId/company', validateRequest(assignCompanySchema), authController.assignCompany);
router.post('/internal/users/batch', authController.batchGetUsers);

export default router;
