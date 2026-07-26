import { Router } from "express";
import { createUser, loginUser } from "../controllers/auth/index.js";
import { authenticateToken } from "../middleware/index.js";
import { createSession, getSessions, updateSession, deleteSession } from "../controllers/sessions/index.js";

const router = Router();

//AUTH and USER CREATE
router.post('/create-user', (req, res) => createUser(req, res));
router.post('/login-user', (req, res) => loginUser(req, res));

// USER SESSIONS
router.post('/create-session', authenticateToken, createSession);
router.post('/get-sessions', authenticateToken, getSessions);
router.put('/update-session/:sessionId', authenticateToken, updateSession);
router.put('/delete-session/:sessionId', authenticateToken, deleteSession);

export default router;
