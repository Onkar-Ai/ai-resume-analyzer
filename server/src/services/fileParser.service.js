import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';

/**
 * Extracts raw text from uploaded document buffers based on file type.
 * Supported types: PDF, DOCX, DOC.
 * 
 * @param {Buffer} buffer - File buffer from Multer
 * @param {string} mimeType - File MIME type or filename extension
 * @param {string} originalName - Original filename for extension detection
 * @returns {Promise<string>} Extracted raw text
 */
export async function parseDocument(buffer, mimeType, originalName = '') {
  if (!buffer || buffer.length === 0) {
    throw createCustomError('Uploaded file buffer is empty.', 400, 'EMPTY_FILE');
  }

  const isPdf = mimeType === 'application/pdf' || originalName.toLowerCase().endsWith('.pdf');
  const isDocx = mimeType.includes('wordprocessingml') || 
                 mimeType.includes('msword') || 
                 originalName.toLowerCase().endsWith('.docx') || 
                 originalName.toLowerCase().endsWith('.doc');

  let extractedText = '';

  try {
    if (isPdf) {
      const data = await pdfParse(buffer);
      extractedText = data ? data.text : '';
    } else if (isDocx) {
      const result = await mammoth.extractRawText({ buffer });
      extractedText = result ? result.value : '';
    } else {
      throw createCustomError('Unsupported file type for text parsing.', 400, 'UNSUPPORTED_TYPE');
    }
  } catch (err) {
    if (err.statusCode) throw err;
    throw createCustomError(
      `Failed to parse document content: ${err.message}. The file may be password-protected or corrupted.`,
      422,
      'FILE_PARSE_FAILED'
    );
  }

  const trimmedText = extractedText ? extractedText.trim() : '';

  if (!trimmedText || trimmedText.length < 20) {
    throw createCustomError(
      'Could not extract meaningful text from the resume. If this is a scanned image PDF, please provide a text-based PDF or DOCX file.',
      422,
      'NO_PARSEABLE_TEXT'
    );
  }

  return trimmedText;
}

function createCustomError(message, statusCode, code) {
  const err = new Error(message);
  err.statusCode = statusCode;
  err.code = code;
  return err;
}
