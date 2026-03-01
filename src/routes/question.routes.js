import express from "express";
import { createQuestion } from "../controllers/question.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authenticate, createQuestion);

export default router;