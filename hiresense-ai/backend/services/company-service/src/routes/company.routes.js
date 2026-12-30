import { Router } from 'express';
import { validateRequest } from '@hiresense/backend-shared';
import * as companyController from '../controllers/company.controller.js';
import {
  createCompanySchema,
  updateCompanySchema,
  inviteMemberSchema,
  createMemberSchema,
  updateMemberRoleSchema,
  updateSettingsSchema,
  updateSidebarConfigSchema,
} from '../validators/company.validator.js';

const router = Router();

router.post('/', validateRequest(createCompanySchema), companyController.createCompany);
router.get('/current', companyController.getCurrent);
router.patch('/current', validateRequest(updateCompanySchema), companyController.updateCurrent);

router.get('/members', companyController.listMembers);
router.post('/members', validateRequest(createMemberSchema), companyController.createMember);
router.get('/internal/members', companyController.listInternalMembers);
router.patch('/members/:memberId/role', validateRequest(updateMemberRoleSchema), companyController.updateMemberRole);
router.delete('/members/:memberId', companyController.removeMember);

router.get('/invitations', companyController.listInvitations);
router.post('/invitations', validateRequest(inviteMemberSchema), companyController.createInvitation);
router.delete('/invitations/:id', companyController.revokeInvitation);
router.post('/invitations/:token/accept', companyController.acceptInvitation);

router.get('/settings', companyController.getSettings);
router.patch('/settings', validateRequest(updateSettingsSchema), companyController.updateSettings);

router.get('/sidebar-config', companyController.getSidebarConfig);
router.patch('/sidebar-config', validateRequest(updateSidebarConfigSchema), companyController.updateSidebarConfig);

router.post('/internal/batch', companyController.batchGetCompanies);

export default router;
