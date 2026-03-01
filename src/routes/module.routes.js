import express from "express";
import { createModule, getModules } from "../controllers/module.controller.js";

const router = express.Router();

router.post("/", createModule);


router.get("/", getModules);

export default router;