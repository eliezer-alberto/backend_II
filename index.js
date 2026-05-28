import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import passport from 'passport';
import { config } from './src/config/dotenv.config.js';
import authRouter from './src/routers/auth.router.js';
import initializePassport from './src/config/passport.config.js';

const app = express();
const PORT = config.port;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

initializePassport();
app.use(passport.initialize());

mongoose.connect(config.mongoUri)
    .then(() => console.log('🚀 Conectado con éxito a MongoDB Atlas'))
    .catch((error) => console.error('❌ Error al conectar a MongoDB:', error));

app.use('/api/v1/auth', authRouter);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});