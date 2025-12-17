import { mailer } from "../config/mailtrap";

export const sendEmail = async (
  to: string,
  subject: string,
  html: string
) => {
  await mailer.sendMail({
    from: "no-reply@auth.com",
    to,
    subject,
    html,
  });
};
