import express from "express";
import { createChangelog, getChangelogs,getChangelogById } from "../controllers/changelog.controller.js";

const router = express.Router();

router.post("/create", createChangelog);

router.get("/all", getChangelogs);

router.get("/:id", getChangelogById);

export default router;
