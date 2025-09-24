// auth.routes.js
import express from 'express';
import { registerUser, loginUser, recoverPassword } from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/recover', recoverPassword);

export default router;
