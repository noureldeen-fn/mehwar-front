'use client';

import * as React from 'react';
import { FileText, Trash2, UploadCloud, AlertCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from './button';
import { cn } from '@/lib/utils';

export interface FileDropzoneProps {
  acceptType?: 'all' | 'image' | 'pdf';
  onFileSelect?: (file: File) => void;
  onFileRemove?: () => void;
  isUploading?: boolean;
  uploadProgress?: number; // 0 to 100
  className?: string;
  id?: string;
}

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_PDF_SIZE = 10 * 1024 * 1024; // 10MB

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const ALLOWED_PDF_TYPES = ['application/pdf'];

/**
 * File Dropzone for Cloudflare R2 Presigned Uploads
 * 
 * Strict enterprise rules:
 * 1. Validates max 5MB for images and 10MB for PDFs on client before initiation.
 * 2. Visual feedback with progress bar and localized errors.
 * 3. Supports keyboard navigation and drag-and-drop.
 */
export function FileDropzone({
  acceptType = 'all',
  onFileSelect,
  onFileRemove,
  isUploading = false,
  uploadProgress = 0,
  className,
  id,
}: FileDropzoneProps) {
  const t = useTranslations('ui.fileDropzone');

  const [isDragOver, setIsDragOver] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);

  const inputRef = React.useRef<HTMLInputElement>(null);

  const acceptMimeTypes = React.useMemo(() => {
    if (acceptType === 'image') return ALLOWED_IMAGE_TYPES.join(',');
    if (acceptType === 'pdf') return ALLOWED_PDF_TYPES.join(',');
    return [...ALLOWED_IMAGE_TYPES, ...ALLOWED_PDF_TYPES].join(',');
  }, [acceptType]);

  const validateAndProcessFile = (file: File): boolean => {
    setErrorMessage(null);

    const isImage = ALLOWED_IMAGE_TYPES.includes(file.type);
    const isPdf = ALLOWED_PDF_TYPES.includes(file.type);

    if (acceptType === 'image' && !isImage) {
      setErrorMessage(t('unsupportedType'));
      return false;
    }

    if (acceptType === 'pdf' && !isPdf) {
      setErrorMessage(t('unsupportedType'));
      return false;
    }

    if (!isImage && !isPdf) {
      setErrorMessage(t('unsupportedType'));
      return false;
    }

    // Size check
    if (isImage && file.size > MAX_IMAGE_SIZE) {
      setErrorMessage(t('fileSizeExceeded', { maxSize: 5 }));
      return false;
    }

    if (isPdf && file.size > MAX_PDF_SIZE) {
      setErrorMessage(t('fileSizeExceeded', { maxSize: 10 }));
      return false;
    }

    setSelectedFile(file);

    if (isImage) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }

    onFileSelect?.(file);
    return true;
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const handleRemove = () => {
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    setErrorMessage(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    onFileRemove?.();
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className={cn('w-full space-y-3', className)}>
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={acceptMimeTypes}
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Selected File Card */}
      {selectedFile ? (
        <div className="flex items-center justify-between gap-3 p-4 rounded-[12px] border border-line bg-surface shadow-token">
          <div className="flex items-center gap-3 truncate">
            {previewUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={previewUrl}
                alt={selectedFile.name}
                className="size-12 rounded-[8px] object-cover border border-line shrink-0"
              />
            ) : (
              <div className="flex size-12 items-center justify-center rounded-[8px] bg-ivory text-primary border border-line shrink-0">
                <FileText className="size-6" strokeWidth={1.5} />
              </div>
            )}

            <div className="truncate">
              <span className="text-sm font-semibold text-ink truncate block">
                {selectedFile.name}
              </span>
              <span className="text-xs text-ink-soft tabular-nums">
                {formatSize(selectedFile.size)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="iconSm"
              onClick={handleRemove}
              aria-label={t('removeFile')}
              title={t('removeFile')}
              className="text-[var(--danger)] hover:bg-[var(--danger)]/10"
            >
              <Trash2 className="size-4" strokeWidth={1.5} />
            </Button>
          </div>
        </div>
      ) : (
        /* Drag and Drop Zone */
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={cn(
            'flex flex-col items-center justify-center p-8 rounded-[12px] border-2 border-dashed transition-all cursor-pointer select-none text-center',
            isDragOver
              ? 'border-primary bg-primary/5'
              : 'border-line bg-surface hover:bg-ivory/40'
          )}
        >
          <div className="flex size-12 items-center justify-center rounded-full bg-ivory text-primary mb-3 shadow-token">
            <UploadCloud className="size-6" strokeWidth={1.5} />
          </div>

          <span className="font-semibold text-sm text-ink mb-1">
            {isDragOver ? t('dropActive') : t('dropPrompt')}
          </span>

          <span className="text-xs text-ink-soft max-w-sm leading-relaxed">
            {t('supportedFormats')}
          </span>
        </div>
      )}

      {/* Progress Bar */}
      {isUploading && (
        <div className="space-y-1.5 p-3 rounded-[10px] bg-ivory border border-line">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-ink">{t('uploading')}</span>
            <span className="text-ink-soft tabular-nums">{uploadProgress}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-line/60">
            <div
              className="h-full bg-primary transition-all duration-200"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Error Message */}
      {errorMessage && (
        <div className="flex items-center gap-2 p-3 rounded-[8px] bg-[var(--danger)]/10 text-xs text-[var(--danger)] border border-[var(--danger)]/30">
          <AlertCircle className="size-4 shrink-0" strokeWidth={1.5} />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
}
