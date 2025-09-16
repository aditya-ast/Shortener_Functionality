import { and, eq } from "drizzle-orm";
import db from "../db/config.js";
import { urlTable } from "../models/url.model.js";
import { shortenPostRequestBodySchema } from "../validation/request.validation.js";
import { nanoid } from 'nanoid'

export const HandleShortenRoute = async (req, res) => {

    const validationResult = await shortenPostRequestBodySchema.safeParseAsync(req.body)
    if (validationResult.error) {
        return res.status(400).json({ error: validationResult.error })
    }

    const { url, code } = validationResult.data;

    const shortCode = code ?? nanoid(6)


    const [result] = await db.insert(urlTable).values({
        shortCode,
        targetURL: url,
        userId: req.user.id
    }).returning({ id: urlTable.id, shortCode: urlTable.shortCode, targetURL: urlTable.targetURL })

    return res.status(201).json({ id: result.id, shortCode: result.shortCode, targetURL: result.targetURL })
}

export const GetByShortCode = async (req, res) => {
    const code = req.params.shortCode;

    const [result] = await db.select().from(urlTable).where(eq(urlTable.shortCode, code));

    if(!result) {
        return res.status(404).json({error: `Invalid URL`})
    }

    return res.redirect(result.targetURL)
}

export const GetAllURL = async (req, res) => {
    const codes = await db.select().from(urlTable).where(eq(urlTable.userId, req.user.id));

    return res.json({ codes })
}

export const GetDeleteURL = async (req, res) => {
    const id = req.params.id;

    const result = await db.delete(urlTable).where(and(eq(urlTable.id, id), eq(urlTable.userId, req.user.id)))
    if (result.rowCount === 0) {
    return res.status(404).json({ error: "URL not found or not owned by user" });
}

    return res.status(200).json({ deleted: `success` })
}
