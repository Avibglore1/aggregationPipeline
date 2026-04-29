import express from "express";
import { getOwnershipReport } from "../controllers/report.controller.js";

const router = express.Router();

router.get('/ownership-chain', getOwnershipReport);

export default router