import { eq } from "drizzle-orm";
import db from "../db/config.js";
import { userTable } from "../models/user.model.js";

export const getUserByEmail = async (email) => {
    const [existingEmail] = await db.select({
        id: userTable.id,
        firstname: userTable.firstname,
        lastname: userTable.lastname,
        email: userTable.email,
        password: userTable.password,
        salt: userTable.salt,
    }).from(userTable)
        .where(eq(userTable.email, email))

    return existingEmail
}

export const insertUser = async(firstname, lastname, email, password, salt) => {
    const [user] = await db.insert(userTable).values({
        firstname,
        lastname,
        email,
        password,
        salt
    }).returning({ id: userTable.id })

    return user
}