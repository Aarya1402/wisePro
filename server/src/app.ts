import 'dotenv/config';
import express from 'express';
import authRoutes from './routes/auth.routes';
import plaidRoutes from './routes/plaid.routes';
import { errorMiddleware } from './middlewares/error.middleware';
import expenseRoutes from './routes/expense.route';
import budgetRoutes from './routes/budget.routes';
import dashboardRoutes from './routes/dashboard.routes';
import exchangeRoutes from './routes/exchange.routes';
import stockRoutes from './routes/stock.routes';
import newsRoutes from './routes/news.routes';
import financialHealthRoutes from './routes/financialHealth.routes';

const cors = require('cors');
const app = express();

app.use(
  cors({
    origin: '*', // Allow only this origin
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'], // Specify allowed methods
  })
);

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/plaid', plaidRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/budgets', budgetRoutes);
app.use('/api/exchange', exchangeRoutes);
app.use('/api/investments', stockRoutes);
app.use('/api/insights', financialHealthRoutes);
app.use('/api/news', newsRoutes);
app.use(errorMiddleware);

export default app;
