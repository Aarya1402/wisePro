import "dotenv/config";
import express from "express";
import authRoutes from "./routes/auth.routes";
import plaidRoutes from "./routes/plaid.routes";
import { errorMiddleware } from "./middlewares/error.middleware";
import transactionRoutes from "./routes/transaction.routes";
const cors = require('cors');
const app = express();

app.use(cors({
  origin: '*', // Allow only this origin
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // Specify allowed methods
}));

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/plaid", plaidRoutes);
app.use("/api/transactions", transactionRoutes);

app.use(errorMiddleware);

export default app;

