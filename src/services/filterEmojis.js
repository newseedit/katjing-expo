import emojiRegex from 'emoji-regex'

export function filterEmojis(text) {
  const emojiPattern = emojiRegex();
  const filteredText = text.replace(emojiPattern, '');

  return filteredText;
}
