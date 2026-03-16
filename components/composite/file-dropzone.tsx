'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

interface FileDropzoneProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  onValidationError?: (message: string) => void;
  maxFiles?: number;
  maxSizeMb?: number;
  accept?: string;
  className?: string;
}

function uniqueFiles(files: File[]) {
  const seen = new Set<string>();
  return files.filter((file) => {
    const key = `${file.name}-${file.size}-${file.lastModified}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function FileDropzone({
  files,
  onFilesChange,
  onValidationError,
  maxFiles = 5,
  maxSizeMb = 10,
  accept = '.pdf,.zip',
  className,
}: FileDropzoneProps) {
  const maxSizeBytes = maxSizeMb * 1024 * 1024;

  const applyFiles = (incoming: File[]) => {
    const nextFiles = uniqueFiles([...files, ...incoming]);

    if (nextFiles.length > maxFiles) {
      onValidationError?.(`You can upload up to ${maxFiles} files only.`);
      return;
    }

    const firstTooLarge = nextFiles.find((file) => file.size > maxSizeBytes);
    if (firstTooLarge) {
      onValidationError?.(`\"${firstTooLarge.name}\" exceeds ${maxSizeMb}MB.`);
      return;
    }

    onFilesChange(nextFiles);
  };

  return (
    <div
      className={cn(
        'relative rounded-lg border border-dashed border-[#ef7f74] bg-[#fdecea] px-6 py-10 text-center',
        className
      )}
      onDrop={(event) => {
        event.preventDefault();
        const droppedFiles = Array.from(event.dataTransfer.files);
        applyFiles(droppedFiles);
      }}
      onDragOver={(event) => event.preventDefault()}
    >
      {files.length > 0 ? (
        <div className="absolute right-4 top-4 flex max-w-[45%] flex-wrap justify-end gap-2">
          {files.map((file) => (
            <div
              key={`${file.name}-${file.lastModified}`}
              className="inline-flex items-center gap-1 rounded-full bg-[#f26d5f] px-3 py-1 text-xs font-medium text-white"
            >
              <Image src="/Icons/Document.svg" alt="Document" width={12} height={12} />
              <span className="max-w-[140px] truncate">{file.name}</span>
            </div>
          ))}
        </div>
      ) : null}

      <Image src="/Icons/backup.svg" alt="Upload" width={28} height={28} className="mx-auto mb-3" />
      <p className="text-sm text-neutral-700">
        Drag your file(s) or{' '}
        <label className="cursor-pointer text-[#e8442c] underline-offset-2 hover:underline">
          browse
          <input
            type="file"
            className="sr-only"
            accept={accept}
            multiple
            onChange={(event) => {
              const chosenFiles = Array.from(event.target.files ?? []);
              applyFiles(chosenFiles);
              event.currentTarget.value = '';
            }}
          />
        </label>
      </p>
      <p className="mt-1 text-xs text-neutral-500">Max {maxSizeMb} MB files are allowed</p>
    </div>
  );
}
