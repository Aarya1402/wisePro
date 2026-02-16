import { sendEmail } from "./email.service";
export const sendBudgetAlertEmail = async (
  email: string,
  category: string,
  percent: number,
  spent: number,
  limit: number
) => {
  const subject =
    percent >= 100
      ? `🚨 Budget exceeded for ${category}`
      : `⚠️ Budget limit warning for ${category}`;
  console.log(email);
  const html = `
    <h2>${category} Budget Alert</h2>
    <p>You have used <strong>${percent}%</strong> of your budget.</p>
    <p><strong>Spent:</strong> ${spent.toFixed(2)}</p>
    <p><strong>Limit:</strong> ${limit.toFixed(2)}</p>
    ${
      percent >= 100
        ? "<p style='color:red'>You have exceeded your budget.</p>"
        : "<p>Please review your spending.</p>"
    }
  `;

  await sendEmail(email, subject, html);
};
