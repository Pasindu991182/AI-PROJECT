import express from "express";
import { auth } from "../middlewares/auth.js";
import { generateArticle } from "../controllers/aiControllers.js";
import { requireAuth } from "@clerk/express";

const aiRouter = express.Router();

aiRouter.post('/generate-article',requireAuth(),auth,generateArticle)

export default aiRouter