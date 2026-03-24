import { Router } from 'express';
import { register, login } from '../controllers/authController';

const router = Router();

// Rota para Cadastro de novo Usuário + Perfis
router.post('/register', register);

// Rota de Login validando contra Hash e Pepper
router.post('/login', login);

export default router;
