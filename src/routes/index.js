import { Router } from "express";
import { createUser, loginUser } from "../controllers/auth/index.js";
import { authenticateToken } from "../middleware/index.js";
import { createSession, getSessions, updateSession, deleteSession } from "../controllers/sessions/index.js";
import { hoursPerWeekInsight, topFiveTagsByTimeSpentInsight } from "../controllers/insights/index.js";

const router = Router();

//AUTH and USER CREATE
router.post('/create-user', (req, res) => createUser(req, res));
router.post('/login-user', (req, res) => loginUser(req, res));

// USER SESSIONS
router.post('/create-session', authenticateToken, createSession);
router.post('/get-sessions', authenticateToken, getSessions);
router.put('/update-session/:sessionId', authenticateToken, updateSession);
router.put('/delete-session/:sessionId', authenticateToken, deleteSession);

// GOALS - TO BE ADDED

// INSIGHTS
router.get('/insights/hours-per-week', authenticateToken, hoursPerWeekInsight);
router.get('/insights/top-five-tags', authenticateToken, topFiveTagsByTimeSpentInsight);

export default router;
