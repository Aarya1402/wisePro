/* eslint-disable @typescript-eslint/no-explicit-any */
import { allowed } from '../constants/allowed';
export interface FinancialHealthAI {
  score: number;
  status: 'Excellent' | 'Good' | 'Fair' | 'Needs Attention';
  factorBreakdown: {
    savings: number;
    expenses: number;
    budgets: number;
    investments: number;
    debt: number;
  };
  summary: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}

export const validateFinancialHealthAI = (data: any): FinancialHealthAI => {
  const isScore = (n: unknown): n is number =>
    typeof n === 'number' && n >= 0 && n <= 100;

  if (!isScore(data.score)) throw new Error('Invalid score');

  if (!allowed.includes((data as any).status))
    throw new Error('Invalid status');

  for (const k of ['savings', 'expenses', 'budgets', 'investments', 'debt']) {
    if (
      !isScore(
        (data as any).factorBreakdown?.[
          k as keyof FinancialHealthAI['factorBreakdown']
        ]
      )
    ) {
      throw new Error(`Invalid factor score: ${k}`);
    }
  }

  if (
    !Array.isArray((data as any).strengths) ||
    !Array.isArray((data as any).weaknesses) ||
    !Array.isArray((data as any).recommendations)
  ) {
    throw new Error('Invalid insight arrays');
  }

  return data as FinancialHealthAI;
};
