import express from "express";
import {
  createCourse,
  getAllCourses,
  getCourseById,
  enrollCourse,
  getMyCourses,
  getCourseStudents,
  getCourseStructure
} from "../controllers/course.controller.js";

import protect from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protect, createCourse);
router.get("/", protect, getAllCourses);
router.get("/my-courses", protect, getMyCourses);

router.get("/:id", protect, getCourseById);
router.post("/:id/enroll", protect, enrollCourse);
router.get("/:id/students", protect, getCourseStudents);

// ⭐ ADD THIS LINE
router.get("/:id/structure", protect, getCourseStructure);

export default router;