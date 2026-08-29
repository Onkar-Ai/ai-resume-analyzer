/**
 * Sanitizes and truncates input text to protect LLM context limits and prevent prompt bloat.
 * 
 * @param {string} text - Raw input text (Resume or Job Description)
 * @param {number} maxChars - Maximum allowed character length (default: 15,000 ~ 3,500 tokens)
 * @returns {string} Sanitized text
 */
export function sanitizeText(text, maxChars = 15000) {
  if (typeof text !== 'string') {
    return '';
  }

  // 1. Remove non-printable control characters (except standard newlines and tabs)
  let cleanText = text.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');

  // 2. Normalize multiple spaces, carriage returns, and blank lines
  cleanText = cleanText
    .replace(/\r\n/g, '\n')
    .replace(/\t/g, ' ')
    .replace(/ {2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  // 3. Truncate safely at character limit if needed
  if (cleanText.length > maxChars) {
    cleanText = cleanText.substring(0, maxChars) + '\n...[Content truncated for length constraints]';
  }

  return cleanText;
}
