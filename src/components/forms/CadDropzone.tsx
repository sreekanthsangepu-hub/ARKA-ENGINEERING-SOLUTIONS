'use client';

import { useRef, useState, type DragEvent } from 'react';
import { FileCode2, ShieldCheck, UploadCloud, X } from 'lucide-react';
import { CAD_FILE_EXT_REGEX, type RfqFileMeta } from '@/lib/validation';

const MAX_FILES = 10;
const MAX_FILE_BYTES = 50 * 1024 * 1024; // 50 MB

export interface CadDropzoneProps {
  files: readonly RfqFileMeta[];
  onChange: (nextFiles: RfqFileMeta[]) => void;
  disabled?: boolean;
  error?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Accessible multi-file CAD & drawing dropzone supporting .STEP/.STP/.IGES/.IGS/.SLDPRT/
 * .SLDASM/.DWG/.DXF/.PDF up to 50 MB per file (max 10 files).
 */
export function CadDropzone({
  files,
  onChange,
  disabled = false,
  error,
}: CadDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const processFiles = (incoming: FileList | null) => {
    if (!incoming || incoming.length === 0) return;
    setLocalError(null);

    const next = [...files];
    const rejected: string[] = [];

    for (const file of Array.from(incoming)) {
      if (next.length >= MAX_FILES) {
        rejected.push(`Maximum ${MAX_FILES} files allowed per RFQ.`);
        break;
      }
      if (!/^[a-zA-Z0-9._\s()-]+$/.test(file.name)) {
        rejected.push(`${file.name}: filename contains unsupported special characters.`);
        continue;
      }
      if (!CAD_FILE_EXT_REGEX.test(file.name)) {
        rejected.push(
          `${file.name}: unsupported format (use STEP, IGES, SLDPRT, SLDASM, DWG, DXF, or PDF).`
        );
        continue;
      }
      if (file.size <= 0 || file.size > MAX_FILE_BYTES) {
        rejected.push(`${file.name}: must be between 1 B and 50 MB.`);
        continue;
      }
      const duplicate = next.some(
        (existing) => existing.filename === file.name && existing.byteSize === file.size
      );
      if (duplicate) continue;

      next.push({
        assetId: crypto.randomUUID(),
        filename: file.name,
        byteSize: file.size,
        mimeType: file.type || 'application/octet-stream',
      });
    }

    if (rejected.length > 0) {
      setLocalError(rejected[0] ?? 'Some files could not be attached.');
    }
    onChange(next);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    processFiles(e.dataTransfer.files);
  };

  const handleRemove = (idx: number) => {
    const next = files.filter((_, i) => i !== idx);
    onChange(next);
  };

  const displayError = localError ?? error;

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`rounded-xl border-2 border-dashed p-5 transition-colors ${
          isDragging
            ? 'border-[#0F2942] bg-[#0F2942]/5'
            : 'border-[#E2E8F0] bg-[#F6F8FB] hover:border-[#0F2942]/60'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          disabled={disabled}
          accept=".step,.stp,.iges,.igs,.sldprt,.sldasm,.dwg,.dxf,.pdf"
          onChange={(e) => {
            processFiles(e.target.files);
            e.target.value = '';
          }}
          className="sr-only"
          aria-label="Upload CAD models or engineering drawings"
        />

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B192C] text-[#1D5BD6]">
              <UploadCloud className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">
                Attach Native CAD Models or 2D Drawings
              </p>
              <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[#475569]">
                .STEP .STP .IGES .SLDPRT .SLDASM .DWG .DXF .PDF · Max 50 MB/file · Up to 10 files
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#0F2942] bg-white px-4 text-xs font-semibold text-[#0F2942] transition-colors hover:bg-[#0F2942] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Select CAD Files
          </button>
        </div>
      </div>

      {displayError && (
        <p role="alert" className="text-xs font-medium text-red-600">
          {displayError}
        </p>
      )}

      {files.length > 0 && (
        <ul className="space-y-2" aria-label="Attached CAD files">
          {files.map((file, idx) => (
            <li
              key={`${file.filename}-${file.byteSize}-${idx}`}
              className="flex items-center justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <FileCode2 className="h-4 w-4 shrink-0 text-[#0F2942]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[#0F172A]">{file.filename}</p>
                  <p className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[10px] text-[#475569]">
                    <span>{formatBytes(file.byteSize)}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-0.5 text-emerald-700">
                      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      Validated
                    </span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleRemove(idx)}
                aria-label={`Remove ${file.filename}`}
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#475569] transition-colors hover:bg-[#F6F8FB] hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
