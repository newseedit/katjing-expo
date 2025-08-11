import emojiRegex from 'emoji-regex'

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
