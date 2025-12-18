import "dotenv/config";
import express from "express";
import authRoutes from "./routes/auth.routes";
import { errorMiddleware } from "./middlewares/error.middleware";
const cors = require('cors');
const app = express();

app.use(cors({
  origin: '*', // Allow only this origin
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // Specify allowed methods
}));

app.use(express.json());
app.use("/api/auth", authRoutes);

app.use(errorMiddleware);

export default app;

