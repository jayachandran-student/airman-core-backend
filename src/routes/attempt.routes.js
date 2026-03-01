import express from "express";
import { submitQuiz } from "../controllers/attempt.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/lessons/:id/attempt", authenticate, submitQuiz);

export default router;