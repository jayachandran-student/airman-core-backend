import express from "express";
import { createLesson, getLessonsByModule } from "../controllers/lesson.controller.js";

const router = express.Router();

router.post("/", createLesson);
router.get("/module/:moduleId", getLessonsByModule);

export default router;