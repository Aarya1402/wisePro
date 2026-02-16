import type { FinancialMetrics } from '../services/financialMetrics.service';

export const buildFinancialHealthPrompt = (metrics: FinancialMetrics) => `
You are a certified personal finance analyst.

Rules:
- Assign a Financial Health Score from 0 to 100.
- Use ONLY the provided data.
- Do NOT invent numbers.
- Be conservative and realistic.
- Respond ONLY in valid JSON.

FINANCIAL DATA:
${JSON.stringify(metrics, null, 2)}

Scoring rubric:
- Savings behavior: 30%
- Expense control: 25%
- Budget discipline: 15%
- Investment strength: 20%
- Debt health: 10%

Return strictly in this JSON format:

{
  "score": number,
  "status": "Excellent | Good | Fair | Needs Attention",
  "factorBreakdown": {
    "savings": number,
    "expenses": number,
    "budgets": number,
    "investments": number,
    "debt": number
  },
  "summary": string,
  "strengths": string[],
  "weaknesses": string[],
  "recommendations": string[]
}
`;
