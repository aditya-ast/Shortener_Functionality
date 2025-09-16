import { createHmac, randomBytes } from "node:crypto";


export const hashedPasswordWithSalt= (password, givenSalt = undefined) => {
    const salt = givenSalt ?? randomBytes(256).toString('hex');
    const hashedPassword = createHmac('sha256', salt).update(password).digest('hex')

    return {password: hashedPassword, salt}
}