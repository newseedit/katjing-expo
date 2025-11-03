import { jwtDecode } from 'jwt-decode';

export interface Settings {
  version: number;
  recipientNumber: string;
  recipientName: string;
  recipientMessage: string;
  paymentMethod: string;
  roundUp: boolean;
  itemList: Array<{ id: string; name: string; price: number }>;
  language: string;
  childLock: string | null;
  helloWorld?: string;
}

// Unicode-safe base64url encoder
function base64url(str: string): string {
  // Encode to UTF-8, then base64
  let utf8 = encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (_, p1) =>
    String.fromCharCode(parseInt(p1, 16))
  );
  let encoded: string;
  if (typeof btoa === 'function') {
    encoded = btoa(utf8);
  } else {
    // Fallback for Node.js (not used in React Native/browser)
    encoded = Buffer.from(str, 'utf-8').toString('base64');
  }
  // Convert base64 to base64url
  return encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function encodeSettings(settings: Settings): string {
  const header = { alg: "none", typ: "JWT" };
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    ...settings,
    iss: "katjing@newseed.se",
    exp: now + 7 * 24 * 60 * 60, // 7 days from now
  };
  return `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(payload))}.`;
}

export function decodeSettings(token: string): Settings | null {
  try {
    return jwtDecode<Settings>(token);
  } catch (e) {
    return null;
  }
}