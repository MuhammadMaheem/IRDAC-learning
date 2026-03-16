'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
  accept?: string;
  className?: string;
}

export function FileUpload({
  file,
  onFileChange,
  accept = '.jpg,.png,.jpeg',
  className,
}: FileUploadProps) {
  return (
    <div
      className={cn(
        'flex min-h-[200px] flex-col items-center justify-center rounded-[6px] border border-dashed border-primary bg-accent-pink px-6 py-8 text-center',
        className
      )}
      onDrop={(event) => {
        event.preventDefault();
        const droppedFile = event.dataTransfer.files?.[0] ?? null;
        onFileChange(droppedFile);
      }}
      onDragOver={(event) => event.preventDefault()}
    >
      <Image src="/Icons/backup.svg" alt="Upload" width={26} height={26} className="mb-3" />

      <p className="text-[14px] text-[#1a1a1a]">
        Drag your file(s) or{' '}
        <label className="cursor-pointer text-primary hover:text-primary-dark">
          browse
          <input
            type="file"
            className="sr-only"
            accept={accept}
            onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
          />
        </label>
      </p>
      <p className="mt-1 text-[12px] text-[#6b6b6b]">.jpg, .png, .jpeg</p>

      {file ? (
        <span className="mt-4 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-white">
          {file.name}
        </span>
      ) : null}
    </div>
  );
}
