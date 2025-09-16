import { loginPostRequestBodySchema, signupPostRequestBodySchema } from "../validation/request.validation.js";
import { hashedPasswordWithSalt } from "../utils/hash.js";
import { getUserByEmail, insertUser } from "../services/user.service.js";
import jwt from 'jsonwebtoken';
import 'dotenv/config'
import { createUserToken } from "../utils/token.js";

export const Handlesignup = async (req, res) => {

    const validationResult = await signupPostRequestBodySchema.safeParseAsync(req.body)
    if (validationResult.error) {
        return res.status(400).json({ error: validationResult.error.format })
    }

    const { firstname, lastname, email, password } = validationResult.data;

    const existingEmail = await getUserByEmail(email);
    if (existingEmail) {
        return res.status(400).json(`Email ${email} Already Exist, us diffrent Email`)
    }

    const { password: hashedPassword, salt } = hashedPasswordWithSalt(password);

    const user = await insertUser(firstname, lastname, email, hashedPassword, salt);

    return res.status(201).json({ message: `Successfully created`, data: { userId: user.id } })
}

export const Handlelogin = async (req, res) => {
    const validationResult = await loginPostRequestBodySchema.safeParseAsync(req.body);
    if(validationResult.error) {
        return res.status(400).json({})
    }

    const {email, password} = validationResult.data;

    const existingEmail = await getUserByEmail(email)

    if(!existingEmail) {
        return res.status(404).json({error: `User with Email ${email} does not exist`})
    }

    const { password: hashedPassword} = await hashedPasswordWithSalt(password, existingEmail.salt)

    if(hashedPassword !== existingEmail.password) {
        return res.status(400).json({error: `Invalid Password`})
    }

    const token = await createUserToken({id: existingEmail.id})

    return  res.json({name: `${existingEmail.firstname} ${existingEmail.lastname}`, token });

}