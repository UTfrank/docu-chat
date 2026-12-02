import "dotenv/config";

const databaseUrl = process.env.DATABASE_URL;
const jwtSecret = process.env.JWT_SECRET;

if (!databaseUrl) {
  throw new Error("DATABASE_URL environment variable is not defined");
}

if (!jwtSecret) {
  throw new Error("JWT_SECRET environment variable is not defined");
}

export const env = {
  port: process.env.PORT || 8000,
  nodeEnv: process.env.NODE_ENV || "development",
  databaseUrl,
  jwtSecret,
  openaiApiKey: process.env.OPENAI_API_KEY
};