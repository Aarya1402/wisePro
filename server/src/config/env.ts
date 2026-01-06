import dotenv from "dotenv";
dotenv.config();

// Load environment variables with safe defaults for development.
// In production, ensure real values are provided via environment.
export const env = {
    PORT: process.env.PORT || "4000",
    DATABASE_URL: process.env.DATABASE_URL || "mysql://root:Drc%401234@localhost:3306/finance_db",
    JWT_SECRET: process.env.JWT_SECRET || "supersecret",
    JWT_EXPIRES_IN: Number(process.env.JWT_EXPIRES_IN || "86400"),
    MAILTRAP_HOST: process.env.MAILTRAP_HOST || "sandbox.smtp.mailtrap.io",
    MAILTRAP_PORT: Number(process.env.MAILTRAP_PORT || "2525"),
    MAILTRAP_USER: process.env.MAILTRAP_USER || "",
    MAILTRAP_PASS: process.env.MAILTRAP_PASS || "",
};
