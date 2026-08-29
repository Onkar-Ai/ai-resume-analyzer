import multer from 'multer';
import { config } from '../config/env.js';

// Memory storage keeps uploaded files in RAM as Buffer, avoiding disk persistence for PII compliance
const storage = multer.memoryStorage();

const allowedMimeTypes = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword'
];

const allowedExtensions = ['.pdf', '.docx', '.doc'];

const fileFilter = (req, file, cb) => {
  const ext = file.originalname.toLowerCase().substring(file.originalname.lastIndexOf('.'));
  
  if (allowedMimeTypes.includes(file.mimetype) || allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    const error = new Error('Invalid file type. Only PDF and DOCX documents are supported.');
    error.statusCode = 400;
    error.code = 'INVALID_FILE_TYPE';
    cb(error, false);
  }
};

export const uploadMiddleware = multer({
  storage,
  limits: {
    fileSize: config.maxFileSizeMB * 1024 * 1024 // e.g. 5MB
  },
  fileFilter
}).single('resume');
