import { Router } from 'express';
import passport from 'passport';
import { registerUser, loginUser } from '../controllers/auth.controller.js';

const router = Router();

// Endpoint de Registro: POST /api/v1/auth/register
router.post('/register', registerUser);

// Endpoint de Login: POST /api/v1/auth/login
router.post('/login', loginUser);

// Endpoint Current: GET /api/v1/auth/current
router.get('/current', passport.authenticate('jwt', { session: false }), (req, res) => {
    res.json({ 
        status: "success", 
        payload: req.user 
    });
});

export default router;