import emojiRegex from 'emoji-regex'
import { Buffer } from 'buffer';

export const internationalPhoneNumberFormat = (number, countrycode = "46") => {
  if (!number) return "";
  if (number.startsWith("00")) {
    // remove number without leading 00
    return number.slice(2);
  }
  if (number.startsWith("0")) {
    // if number starts with 0, replace it with country code
    number = countrycode + number.slice(1);
  }
  // if any other format assume it is correct
  return number;
};

export function filterEmojis(text) {
  const emojiPattern = emojiRegex();
  const filteredText = text.replace(emojiPattern, '');

  return filteredText;
}

export const decodeBase64 = (base64Jwt) => {
  return typeof atob === 'function'
    ? atob(base64Jwt)
    : Buffer.from(base64Jwt, 'base64').toString('utf-8');
}

export const encodeBase64 = (str) => {
  return typeof btoa === 'function'
    ? btoa(str)
    : Buffer.from(str, 'utf-8').toString('base64');
}
