import { Router } from "express";
import { createUser, loginUser } from "../controllers/auth/index.js";
import { authenticateToken } from "../middleware/index.js";

const router = Router();

//AUTH and USER CREATE
router.post('/create-user', (req, res) => createUser(req, res));
router.post('/login-user', (req, res) => loginUser(req, res));

// USER SESSION
// router.post('/create-session', authenticateToken, (req, res) => createSession(req, res));

export default router;
