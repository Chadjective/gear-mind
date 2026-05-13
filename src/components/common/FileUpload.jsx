import { useState, useRef } from 'react';
import { Upload, FileText } from 'lucide-react';
import { classNames } from '../../utils/helpers';

export function FileUpload({ onFile, accept = '.pdf', maxSize, disabled = false }) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    if (maxSize && file.size > maxSize) {
      onFile(null, `File size must be under ${Math.round(maxSize / 1024 / 1024)}MB`);
      return;
    }
    onFile(file, null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  return (
    <div
      className={classNames(
        'border-2 border-dashed rounded-xl p-8 text-center transition-colors',
        isDragging
          ? 'border-brand-primary bg-brand-primary/5'
          : 'border-gray-300 dark:border-gray-600',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-brand-primary/50'
      )}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={() => setIsDragging(false)}
      onClick={() => !disabled && inputRef.current?.click()}
      role="button"
      tabIndex={disabled ? -1 : 0}
      onKeyDown={(e) => e.key === 'Enter' && !disabled && inputRef.current?.click()}
      aria-label="Upload a file by clicking or dragging"
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
        disabled={disabled}
      />
      <div className="flex flex-col items-center gap-3">
        {isDragging ? (
          <FileText className="w-10 h-10 text-brand-primary" />
        ) : (
          <Upload className="w-10 h-10 text-gray-400 dark:text-gray-500" />
        )}
        <div>
          <p className="font-medium text-gray-900 dark:text-gray-100">
            {isDragging ? 'Drop your file here' : 'Drag & drop your PDF here'}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            or click to browse
          </p>
        </div>
      </div>
    </div>
  );
}
