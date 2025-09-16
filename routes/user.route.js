import express from "express";
import { Handlelogin, Handlesignup } from "../controllers/user.controller.js";

const router = express.Router();

router.post('/signup', Handlesignup);

router.post('/login', Handlelogin);

export default router;