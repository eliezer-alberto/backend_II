import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { config } from '../config/dotenv.config.js';

// Encriptar contraseña
export const createHash = (password) => {
    return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
};

// Comparar contraseña
export const isValidPassword = (user, password) => {
    return bcrypt.compareSync(password, user.password);
};

// Generar el Token de JWT
export const generateToken = (user) => {
    return jwt.sign({ user }, config.jwtSecret, { expiresIn: '1h' });
};