import { parseDocument } from '../src/services/fileParser.service.js';

describe('File Parser Service', () => {
  it('should throw an error for empty buffers', async () => {
    const emptyBuffer = Buffer.from('');
    await expect(parseDocument(emptyBuffer, 'application/pdf', 'resume.pdf'))
      .rejects
      .toThrow('Uploaded file buffer is empty.');
  });

  it('should throw an error for unsupported file types', async () => {
    const buffer = Buffer.from('hello world content text');
    await expect(parseDocument(buffer, 'image/png', 'image.png'))
      .rejects
      .toThrow('Unsupported file type');
  });

  it('should throw file parse error for corrupted invalid PDF structure', async () => {
    const corruptedBuffer = Buffer.from('invalid pdf structure data');
    await expect(parseDocument(corruptedBuffer, 'application/pdf', 'corrupted.pdf'))
      .rejects
      .toThrow('Failed to parse document content');
  });
});
