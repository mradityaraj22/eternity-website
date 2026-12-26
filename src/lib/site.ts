const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = host ? `https://${host}` : "http://localhost:3000";
export const DESCRIPTION = "ETERNITY is where I, Aditya Raj, test big questions with code and publish what happens, even when it fails.";
