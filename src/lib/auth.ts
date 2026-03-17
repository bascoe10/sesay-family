const STORAGE_KEY = "sesay-family-auth";
const TOKEN_VALUE = "authenticated";

export async function verifyPassword(password: string): Promise<boolean> {
  const hash = await sha256(password);
  const expectedHash = process.env.NEXT_PUBLIC_FAMILY_PASSWORD_HASH;
  return hash === expectedHash;
}

async function sha256(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(STORAGE_KEY) === TOKEN_VALUE;
}

export function setAuthenticated(): void {
  localStorage.setItem(STORAGE_KEY, TOKEN_VALUE);
}

export function clearAuth(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function getChatDisplayName(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("sesay-family-chat-name");
}

export function setChatDisplayName(name: string): void {
  localStorage.setItem("sesay-family-chat-name", name);
}
