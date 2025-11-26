/**
 * Dashboard Routes
 * API endpoints for dashboard statistics
 */

import express from 'express';
import { getDashboardStats } from '../controllers/dashboardController.js';

const router = express.Router();

// Public dashboard stats route
router.get('/stats', getDashboardStats);

export default router;