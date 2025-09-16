import express from 'express'
import { GetAllURL, GetByShortCode, GetDeleteURL, HandleShortenRoute } from '../controllers/url.controller.js';
import { ensureAuthenticated } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/shorten',ensureAuthenticated, HandleShortenRoute)

router.get('/code', ensureAuthenticated, GetAllURL)

router.delete('/:id', ensureAuthenticated, GetDeleteURL)

router.get('/:shortCode', GetByShortCode);

export default router