const APP_URL = (import.meta.env.VITE_APP_URL || 'http://localhost:5173').replace(/\/+$/, '')

export const LOGIN_URL = `${APP_URL}/login`
