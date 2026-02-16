import { buildFinancialHealthPrompt } from '../ai/financialHealth.prompt';
import { genAI } from '../config/gemini';
import type { FinancialMetrics } from './financialMetrics.service';

export function extractJson(text: string): string {
  return text
    .replace(/```json/g, '')
    .replace(/```/g, '')
    .trim();
}

export const generateFinancialHealthAI = async (metrics: FinancialMetrics) => {
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.5-flash',
  });

  const prompt = buildFinancialHealthPrompt(metrics);

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  const cleanText = extractJson(text);
  try {
    return JSON.parse(cleanText);
  } catch (err) {
    console.error('RAW AI RESPONSE:', text, err);
    throw new Error('Invalid AI JSON response');
  }
};
