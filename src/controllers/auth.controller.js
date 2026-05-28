import userModel from '../models/user.model.js';
import { createHash, isValidPassword, generateToken } from '../utils/hash.util.js';

export const registerUser = async (req, res) => {
    try {
        const { first_name, last_name, email, password, age } = req.body;

        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.status(400).json({ status: "error", message: "El correo electrónico ya está registrado." });
        }

        const newUser = {
            first_name,
            last_name,
            email,
            password: createHash(password),
            age
        };

        const result = await userModel.create(newUser);
        
        const userResponse = result.toObject();
        delete userResponse.password;

        res.status(201).json({ status: "success", payload: userResponse });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Buscar si el usuario existe en Atlas
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(401).json({ status: "error", message: "Credenciales incorrectas" });
        }

        if (!isValidPassword(user, password)) {
            return res.status(401).json({ status: "error", message: "Credenciales incorrectas" });
        }

        const userTokenData = {
            _id: user._id,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            role: user.role
        };

        const token = generateToken(userTokenData);

        res.cookie('authToken', token, {
            httpOnly: true,      
            maxAge: 60 * 60 * 1000 
        }).json({
            status: "success",
            message: "Login exitoso",
            payload: userTokenData
        });

    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};