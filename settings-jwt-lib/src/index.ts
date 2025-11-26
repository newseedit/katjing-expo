// settings-jwt.ts
import CryptoJS from 'crypto-js';
import Constants from 'expo-constants';

export interface Settings {
  recipientNumber: string;
  recipientName: string;
  recipientMessage: string;
  paymentMethod: string;
  language: string;
  roundUp: boolean;
  childLock: string | null;
}

const JWT_SECRET = Constants.expoConfig?.extra?.JWT_SECRET as string;

console.log("JWT_SECRET:", JWT_SECRET);

function base64url(input: string): string {
  const wordArray = CryptoJS.enc.Utf8.parse(input);
  return CryptoJS.enc.Base64.stringify(wordArray)
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}



function base64urlDecode(input: string): string {
  let base64 = input.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) base64 += '=';
  const parsedWordArray = CryptoJS.enc.Base64.parse(base64);
  return CryptoJS.enc.Utf8.stringify(parsedWordArray);
}

export function encodeSettings(settings: Settings): string {
  const header = { alg: 'HS256', typ: 'JWT' };
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    ...settings,
    iat: now,
    iss: "katjing@newseed.se",
    exp: now + 7 * 24 * 60 * 60  // 7 days expiration
  };
  const headerB64 = base64url(JSON.stringify(header));
  const payloadB64 = base64url(JSON.stringify(payload));
  const signature = CryptoJS.HmacSHA256(`${headerB64}.${payloadB64}`, JWT_SECRET)
    .toString(CryptoJS.enc.Base64)
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
  return `${headerB64}.${payloadB64}.${signature}`;
}

export function decodeSettings(token: string): Settings | null {
  const [headerB64, payloadB64, signature] = token.split('.');
  const validSignature = CryptoJS.HmacSHA256(`${headerB64}.${payloadB64}`, JWT_SECRET)
    .toString(CryptoJS.enc.Base64)
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
  if (signature !== validSignature) return null;
  const payload = JSON.parse(base64urlDecode(payloadB64));
  const now = Math.floor(Date.now() / 1000);
  if (payload.exp && now > payload.exp) return null; // Expired
  return payload as Settings;
}