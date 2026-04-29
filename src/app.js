import express from "express";
import reportRoutes from "./routes/owner.route.js";

const app = express();

app.use(express.json());

app.use('/reports', reportRoutes);

export default app;