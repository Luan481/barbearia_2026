import type { Session } from "../types/auth.types";

const SESSION_KEY = "barbearia.session";

function decodeUserIdFromToken(token: string): string | undefined {
  try {
    const payloadPart = token.split(".")[1];
    if (!payloadPart) return undefined;
    const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
    const json = atob(base64);
    const parsed = JSON.parse(json) as { id?: string };
    return parsed.id;
  } catch {
    return undefined;
  }
}

export function readSession(): Session | null {
  const saved = localStorage.getItem(SESSION_KEY);

  if (!saved) {
    return null;
  }

  try {
    const parsed = JSON.parse(saved) as Session;
    if (!parsed.id && parsed.token) {
      parsed.id = decodeUserIdFromToken(parsed.token);
    }
    return parsed;
  } catch {
    clearSession();
    return null;
  }
}

export function saveSession(session: Session): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}
