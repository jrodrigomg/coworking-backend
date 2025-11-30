export const env = {
  PORT: process.env.PORT,
  DB_HOST: process.env.DB_HOST!,
  DB_USER: process.env.DB_USER!,
  DB_PASS: process.env.DB_PASSWORD!, // <-- FIX
  DB_NAME: process.env.DB_NAME!,
  DB_PORT: Number(process.env.DB_PORT),
  API_KEY: process.env.API_KEY!,
};
