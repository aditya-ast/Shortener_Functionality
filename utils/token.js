import jwt from 'jsonwebtoken';
import 'dotenv/config';
import { userToken } from '../validation/token.validation.js';

const JWT_SECRET = process.env.JWT_SECRET

export const createUserToken= async (payload) => {

    const validationResult = await userToken.safeParseAsync(payload)
    if(validationResult.error) {
        throw new Error(validationResult.error.format);
    }

    const payloadValidationData = validationResult.data;

    const token = jwt.sign(payloadValidationData, JWT_SECRET)
    return token
}

export const validateUserToken =(token) => {
    try {
    const payload = jwt.verify(token, JWT_SECRET);
    return payload
    } catch (err) {
        return null
    } 
}