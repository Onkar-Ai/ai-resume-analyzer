import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, X, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';

export function UploadForm({ onSubmit, isLoading }) {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [validationError, setValidationError] = useState('');
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const validateFile = (selectedFile) => {
    setValidationError('');
    if (!selectedFile) return false;

    const ext = selectedFile.name.toLowerCase().substring(selectedFile.name.lastIndexOf('.'));
    const validExts = ['.pdf', '.docx', '.doc'];

    if (!validExts.includes(ext)) {
      setValidationError('Invalid file format. Please upload a PDF or Word document (.pdf, .docx).');
      return false;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setValidationError('File size exceeds maximum limit of 5MB.');
      return false;
    }

    return true;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (validateFile(droppedFile)) {
        setFile(droppedFile);
      }
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      if (validateFile(selected)) {
        setFile(selected);
      }
    }
  };

  const removeFile = () => {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    if (!file) {
      setValidationError('Please upload a resume file (PDF or DOCX).');
      return;
    }

    if (!jobDescription.trim() || jobDescription.trim().length < 30) {
      setValidationError('Please enter a valid job description (at least 30 characters).');
      return;
    }

    onSubmit(file, jobDescription);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl mx-auto">
      {validationError && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex items-center gap-3 text-rose-300 text-sm animate-fade-in">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Resume File Upload Box */}
        <div className="flex flex-col space-y-2">
          <label className="text-sm font-semibold text-slate-200 flex items-center justify-between">
            <span>Upload Resume</span>
            <span className="text-xs font-normal text-slate-400">PDF or DOCX (Max 5MB)</span>
          </label>

          {!file ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`relative h-64 border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 ${
                dragActive
                  ? 'border-indigo-400 bg-indigo-500/10 scale-[0.99]'
                  : 'border-slate-800 bg-slate-900/60 hover:border-indigo-500/50 hover:bg-slate-900'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,.doc"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400 mb-3 border border-indigo-500/20">
                <UploadCloud className="w-6 h-6" />
              </div>
              <p className="text-sm font-medium text-slate-200 mb-1">
                <span className="text-indigo-400 font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-slate-500">Supports PDF, DOCX format</p>
            </div>
          ) : (
            <div className="h-64 border border-indigo-500/30 bg-slate-900/90 rounded-2xl p-6 flex flex-col items-center justify-center relative group">
              <button
                type="button"
                onClick={removeFile}
                className="absolute top-4 right-4 p-2 bg-slate-800 hover:bg-rose-500/20 hover:text-rose-400 text-slate-400 rounded-xl transition"
                title="Remove file"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="w-14 h-14 bg-indigo-600/20 text-indigo-400 rounded-2xl flex items-center justify-center mb-3 border border-indigo-500/30">
                <FileText className="w-7 h-7" />
              </div>
              <p className="text-sm font-bold text-slate-100 max-w-[200px] truncate text-center mb-1">
                {file.name}
              </p>
              <p className="text-xs text-slate-400 mb-3">
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" /> Ready for Analysis
              </div>
            </div>
          )}
        </div>

        {/* Job Description Textarea */}
        <div className="flex flex-col space-y-2">
          <label className="text-sm font-semibold text-slate-200 flex items-center justify-between">
            <span>Job Description</span>
            <span className="text-xs font-normal text-slate-400">Paste full job requirements</span>
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the target Job Description text here... (e.g. Senior Frontend Engineer requirements, required tech stack, responsibilities)"
            rows={9}
            className="w-full h-64 bg-slate-900/60 border border-slate-800 rounded-2xl p-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 resize-none transition"
          />
        </div>
      </div>

      <div className="flex justify-center pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-base rounded-2xl shadow-xl shadow-indigo-600/25 flex items-center justify-center gap-3 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01]"
        >
          <Sparkles className="w-5 h-5 text-indigo-200" />
          <span>Analyze Resume & Fit Score</span>
        </button>
      </div>
    </form>
  );
}
