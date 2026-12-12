// Google sign-in is only available when a client ID is configured at build time.
export const AUTH_ENABLED = Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID);
