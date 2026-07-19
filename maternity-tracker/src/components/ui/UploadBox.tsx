// ═══════════════════════════════════════════════════════
// UPLOAD BOX — Drag & Drop file upload with progress
// ═══════════════════════════════════════════════════════

import { useState, useRef, type DragEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, X, CheckCircle } from 'lucide-react';
import type { FileData } from '../../types';

interface UploadBoxProps {
  label: string;
  accept?: string;
  onFileSelect: (file: FileData) => void;
  onFileRemove: () => void;
  file: FileData | null;
  helperText?: string;
}

export default function UploadBox({
  label,
  accept = '.pdf',
  onFileSelect,
  onFileRemove,
  file,
  helperText,
}: UploadBoxProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) processFile(droppedFile);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) processFile(selectedFile);
  };

  const processFile = (rawFile: File) => {
    // Validate file type
    if (accept === '.pdf' && rawFile.type !== 'application/pdf') {
      alert('Please upload a PDF file only.');
      return;
    }

    // Simulate upload progress
    // TODO: Connect Upload Reports API
    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          const fileData: FileData = {
            name: rawFile.name,
            size: rawFile.size,
            type: rawFile.type,
            uploadProgress: 100,
          };
          onFileSelect(fileData);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-text-primary mb-1.5">{label}</label>

      <AnimatePresence mode="wait">
        {!file && !isUploading ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={`
              relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
              transition-all duration-200
              ${isDragging
                ? 'border-primary bg-accent/50 scale-[1.01]'
                : 'border-gray-200 hover:border-primary/50 hover:bg-gray-50'
              }
            `}
          >
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              onChange={handleFileChange}
              className="hidden"
            />
            <Upload className={`w-8 h-8 mx-auto mb-3 ${isDragging ? 'text-primary' : 'text-text-muted'}`} />
            <p className="text-sm font-medium text-text-primary mb-1">
              {isDragging ? 'Drop your file here' : 'Drag & drop or click to upload'}
            </p>
            <p className="text-xs text-text-muted">
              {helperText || 'PDF files only, max 10MB'}
            </p>
          </motion.div>
        ) : isUploading ? (
          <motion.div
            key="uploading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="border border-gray-200 rounded-xl p-5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-accent rounded-lg">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">Uploading...</p>
                <p className="text-xs text-text-muted">{uploadProgress}%</p>
              </div>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <motion.div
                className="bg-primary h-2 rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${uploadProgress}%` }}
                transition={{ duration: 0.15 }}
              />
            </div>
          </motion.div>
        ) : file ? (
          <motion.div
            key="uploaded"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="border border-success/30 bg-success-light/30 rounded-xl p-4"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-success-light rounded-lg">
                <CheckCircle className="w-5 h-5 text-success" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">{file.name}</p>
                <p className="text-xs text-text-muted">{formatSize(file.size)}</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onFileRemove();
                }}
                className="p-1.5 rounded-lg hover:bg-danger-light transition-colors group"
                aria-label="Remove file"
              >
                <X className="w-4 h-4 text-text-muted group-hover:text-danger" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
