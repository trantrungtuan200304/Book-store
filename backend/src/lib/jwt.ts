import jwt from 'jsonwebtoken';
import { IAccessTokenPayload } from '../types/auth.type';

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ? Number(process.env.JWT_EXPIRES_IN) : 3600;

export const generateToken = (payload: IAccessTokenPayload): string => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN, });
}