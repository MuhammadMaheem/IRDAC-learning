'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button, Checkbox, Input, Textarea } from '@/components/ui';
import { Card } from '@/components/ui/card';
import { FileDropzone, FormField } from '@/components/composite';
import {
  RESEARCH_CONTENT_TYPES,
  type ResearchUploadFormData,
  researchUploadSchema,
} from '@/features/research/schemas/research-upload.schema';

type FormErrors = Partial<
  Record<'title' | 'summary' | 'contentTypes' | 'mediaFiles' | 'sourceUrl' | 'form', string>
>;

const contentTypeLabels: Record<(typeof RESEARCH_CONTENT_TYPES)[number], string> = {
  'policy-insight': 'Policy Insight',
  'research-paper': 'Research Paper',
  brief: 'Brief',
};

export function ResearchUploadForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<ResearchUploadFormData>({
    title: '',
    summary: '',
    contentTypes: [],
    mediaFiles: [],
    sourceUrls: [],
  });
  const [sourceUrlInput, setSourceUrlInput] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const breadcrumbItems = useMemo(
    () => [
      { label: 'Research and Insight', active: false },
      { label: 'Policy Insight no. 01/2026', active: true },
    ],
    []
  );

  const setFieldError = (field: keyof FormErrors, message?: string) => {
    setErrors((current) => ({ ...current, [field]: message }));
  };

  const toggleContentType = (value: (typeof RESEARCH_CONTENT_TYPES)[number]) => {
    setFormData((current) => {
      const alreadySelected = current.contentTypes.includes(value);
      return {
        ...current,
        contentTypes: alreadySelected
          ? current.contentTypes.filter((type) => type !== value)
          : [...current.contentTypes, value],
      };
    });
    setFieldError('contentTypes');
  };

  const addSourceUrl = () => {
    if (!sourceUrlInput.trim()) {
      setFieldError('sourceUrl', 'Please enter a URL first');
      return;
    }

    const urlParse = researchUploadSchema.shape.sourceUrls.safeParse([
      ...formData.sourceUrls,
      sourceUrlInput,
    ]);

    if (!urlParse.success) {
      const message = urlParse.error.issues[0]?.message ?? 'Invalid URL';
      setFieldError('sourceUrl', message);
      return;
    }

    setFormData((current) => ({ ...current, sourceUrls: [...current.sourceUrls, sourceUrlInput] }));
    setSourceUrlInput('');
    setFieldError('sourceUrl');
  };

  const removeSourceUrl = (url: string) => {
    setFormData((current) => ({
      ...current,
      sourceUrls: current.sourceUrls.filter((item) => item !== url),
    }));
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    const parsed = researchUploadSchema.safeParse(formData);

    if (!parsed.success) {
      const nextErrors: FormErrors = {};
      for (const issue of parsed.error.issues) {
        const pathKey = issue.path[0];
        if (pathKey === 'title') nextErrors.title = issue.message;
        if (pathKey === 'summary') nextErrors.summary = issue.message;
        if (pathKey === 'contentTypes') nextErrors.contentTypes = issue.message;
        if (pathKey === 'mediaFiles') nextErrors.mediaFiles = issue.message;
        if (pathKey === 'sourceUrls') nextErrors.sourceUrl = issue.message;
      }
      setErrors(nextErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      const fd = new FormData();
      fd.set('title', parsed.data.title);
      fd.set('summary', parsed.data.summary);
      for (const ct of parsed.data.contentTypes) {
        fd.append('contentTypes', ct);
      }
      for (const file of parsed.data.mediaFiles) {
        fd.append('mediaFiles', file);
      }
      for (const url of parsed.data.sourceUrls) {
        fd.append('sourceUrls', url);
      }

      const res = await fetch('/api/research/papers', {
        method: 'POST',
        credentials: 'include',
        body: fd,
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setErrors({ form: body.message ?? 'Upload failed' });
        setIsSubmitting(false);
        return;
      }

      setErrors({});
      router.push('/dashboard/research/papers');
    } catch {
      setErrors({ form: 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#f3f3f3] p-4 md:p-7">
      <div className="mb-2 flex flex-wrap items-center gap-2 text-[13px]">
        {breadcrumbItems.map((item, index) => (
          <div key={item.label} className="flex items-center gap-2">
            {index > 0 ? <Image src="/Icons/Path 2.svg" alt="Arrow" width={6} height={6} /> : null}
            <span className={item.active ? 'text-[#e8442c]' : 'text-[#1a1a1a]'}>{item.label}</span>
          </div>
        ))}
      </div>

      <h1 className="mb-6 text-[30px] font-bold uppercase tracking-tight text-[#15131b] md:text-[40px]">
        Research Upload Form
      </h1>

      <Card className="rounded-xl border border-[#dfdfdf] bg-[#f4f4f4] p-4 md:p-8">
        <form className="space-y-5" onSubmit={onSubmit} noValidate>
          <FormField label="Research Title" required error={errors.title}>
            <Input
              value={formData.title}
              onChange={(event) => {
                setFormData((current) => ({ ...current, title: event.target.value }));
                setFieldError('title');
              }}
              className="h-11 rounded-lg border-[#d8d8d8] bg-white"
              placeholder=""
            />
          </FormField>

          <FormField label="Research Summary" required error={errors.summary}>
            <Textarea
              value={formData.summary}
              onChange={(event) => {
                setFormData((current) => ({ ...current, summary: event.target.value }));
                setFieldError('summary');
              }}
              rows={6}
              className="rounded-lg border-[#d8d8d8] bg-white resize-none"
              placeholder=""
            />
          </FormField>

          <div className="space-y-1">
            <div className="flex flex-wrap gap-20">
              {RESEARCH_CONTENT_TYPES.map((type) => (
                <Checkbox
                  key={type}
                  label={contentTypeLabels[type]}
                  checked={formData.contentTypes.includes(type)}
                  onChange={() => toggleContentType(type)}
                />
              ))}
            </div>
            {errors.contentTypes ? (
              <p className="text-xs text-[#e8442c]">{errors.contentTypes}</p>
            ) : null}
          </div>

          <div className="rounded-xl border border-[#dfdfdf] bg-white px-4 py-4 md:px-6 md:py-5">
            <div className="mb-3 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-base font-medium text-[#1a1a1a]">Media Upload</h2>
                <p className="text-sm text-[#6b6b6b]">
                  Add your documents here, and you can upload up to 5 files max
                </p>
              </div>
              <button
                type="button"
                className="rounded p-1 hover:bg-neutral-100"
                aria-label="Close upload panel"
              >
                <Image src="/Icons/close.svg" alt="Close" width={16} height={16} />
              </button>
            </div>

            <FileDropzone
              files={formData.mediaFiles}
              onFilesChange={(nextFiles) => {
                setFormData((current) => ({ ...current, mediaFiles: nextFiles }));
                setFieldError('mediaFiles');
              }}
              onValidationError={(message) => setFieldError('mediaFiles', message)}
              className="mt-4"
            />
            {errors.mediaFiles ? (
              <p className="mt-2 text-xs text-[#e8442c]">{errors.mediaFiles}</p>
            ) : null}

            <p className="mt-3 text-xs text-[#6b6b6b]">Only support Pdf and zip files</p>

            {formData.sourceUrls.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {formData.sourceUrls.map((url) => (
                  <button
                    key={url}
                    type="button"
                    onClick={() => removeSourceUrl(url)}
                    className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#f07a6b] bg-[#fdecea] px-3 py-1 text-xs text-[#a53c2f]"
                    title="Remove URL"
                  >
                    <span className="max-w-55 truncate">{url}</span>
                    <span aria-hidden>×</span>
                  </button>
                ))}
              </div>
            ) : null}

            <div className="my-4 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#e7e7e7]" />
              <span className="text-xs uppercase tracking-[0.08em] text-[#8d8d8d]">Or</span>
              <div className="h-px flex-1 bg-[#e7e7e7]" />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-neutral-900">
                Upload from URL
                {errors.sourceUrl ? <span className="ml-0.5 text-[#e8442c]">*</span> : null}
              </label>
              <div className="flex items-center gap-3 justify-between">
                <div className="flex-1 min-w-0">
                  <Input
                    value={sourceUrlInput}
                    onChange={(event) => {
                      setSourceUrlInput(event.target.value);
                      setFieldError('sourceUrl');
                    }}
                    placeholder="Add file URL"
                    className="h-10 w-full rounded-lg border-[#d8d8d8] bg-[#fafafa]"
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="h-10 shrink-0 rounded-lg border-[#e0e0e0] bg-white px-4 text-xs font-semibold text-[#6b6b6b] hover:bg-[#f6f6f6]"
                  onClick={addSourceUrl}
                >
                  Upload
                </Button>
              </div>
              {errors.sourceUrl ? (
                <p className="text-xs text-[#e8442c]">{errors.sourceUrl}</p>
              ) : null}
            </div>
          </div>

          {errors.form ? <p className="text-xs text-[#e8442c]">{errors.form}</p> : null}

          <div className="flex justify-center pt-2">
            <Button
              type="submit"
              isLoading={isSubmitting}
              className="h-11 min-w-42.5 rounded-lg bg-[#ef5f4f] px-8 text-sm font-bold uppercase tracking-[0.02em] text-white hover:bg-[#d94d3d]"
            >
              Publish
            </Button>
          </div>
        </form>
      </Card>
    </section>
  );
}
