export const env = {
  apiUrl: import.meta.env.VITE_API_URL || '/api',
  googleClientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || '',
} as const;
