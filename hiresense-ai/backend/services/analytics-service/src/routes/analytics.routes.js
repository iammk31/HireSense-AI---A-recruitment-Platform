import { Router } from 'express';
import * as analyticsController from '../controllers/analytics.controller.js';

const router = Router();

router.get('/overview', analyticsController.getOverview);
router.get('/pipeline', analyticsController.getPipeline);
router.get('/jobs-performance', analyticsController.getJobsPerformance);
router.get('/interviews', analyticsController.getInterviews);
router.get('/ai-processing', analyticsController.getAiProcessing);
router.get('/admin-summary', analyticsController.getAdminSummary);

export default router;
