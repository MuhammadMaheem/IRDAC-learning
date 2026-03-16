'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button, Input, Select, Textarea } from '@/components/ui';
import { FormField } from '@/components/composite';
import {
  CATEGORY_SELECT_OPTIONS,
  COURSE_MODULES_PREVIEW,
  COURSE_TYPE_SELECT_OPTIONS,
  DURATION_HOUR_OPTIONS,
  DURATION_MINUTE_OPTIONS,
} from '../constants/course-management.constants';
import { addCourseSchema, AddCourseFormData } from '../schemas/add-course.schema';
import { CourseModulePreviewCard } from './CourseModulePreviewCard';
import { createCourseAction } from '@/features/learning/actions/create-course.action';

type FormErrors = Partial<
  Record<
    | 'title'
    | 'instructorName'
    | 'thumbnail'
    | 'durationHours'
    | 'durationMinutes'
    | 'courseType'
    | 'category'
    | 'schedule'
    | 'targetAudience'
    | 'learningObjectives'
    | 'description',
    string
  >
>;

const breadcrumbItems = [
  { label: 'Research and Insight', active: false },
  { label: 'Policy Insight no. 01/2026', active: true },
];

const initialFormState: AddCourseFormData = {
  title: '',
  instructorName: '',
  thumbnail: null,
  durationHours: '',
  durationMinutes: '',
  courseType: '',
  category: '',
  schedule: '',
  targetAudience: '',
  learningObjectives: '',
  description: '',
};

export function AddCourseWebinarForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<AddCourseFormData>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!formData.thumbnail) {
      setThumbnailPreview(null);
      return;
    }

    const objectUrl = URL.createObjectURL(formData.thumbnail);
    setThumbnailPreview(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [formData.thumbnail]);

  const setFieldError = (field: keyof FormErrors, message?: string) => {
    setErrors((current) => ({ ...current, [field]: message }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    const parsed = addCourseSchema.safeParse(formData);

    if (!parsed.success) {
      const nextErrors: FormErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (field === 'title') nextErrors.title = issue.message;
        if (field === 'instructorName') nextErrors.instructorName = issue.message;
        if (field === 'thumbnail') nextErrors.thumbnail = issue.message;
        if (field === 'durationHours') nextErrors.durationHours = issue.message;
        if (field === 'durationMinutes') nextErrors.durationMinutes = issue.message;
        if (field === 'courseType') nextErrors.courseType = issue.message;
        if (field === 'category') nextErrors.category = issue.message;
        if (field === 'schedule') nextErrors.schedule = issue.message;
        if (field === 'targetAudience') nextErrors.targetAudience = issue.message;
        if (field === 'learningObjectives') nextErrors.learningObjectives = issue.message;
        if (field === 'description') nextErrors.description = issue.message;
      }
      setErrors(nextErrors);
      setIsSubmitting(false);
      return;
    }

    const fd = new FormData();
    fd.set('title', parsed.data.title);
    fd.set('instructorName', parsed.data.instructorName);
    fd.set('description', parsed.data.description);
    fd.set('durationHours', parsed.data.durationHours);
    fd.set('durationMinutes', parsed.data.durationMinutes);
    fd.set('courseType', parsed.data.courseType);
    fd.set('category', parsed.data.category);
    fd.set('schedule', parsed.data.schedule);
    fd.set('targetAudience', parsed.data.targetAudience);
    fd.set('learningObjectives', parsed.data.learningObjectives);
    if (formData.thumbnail) fd.set('thumbnail', formData.thumbnail);

    const result = await createCourseAction(fd);

    if (!result.success) {
      if (result.errors) {
        const nextErrors: FormErrors = {};
        for (const [key, messages] of Object.entries(result.errors)) {
          if (Array.isArray(messages) && messages.length > 0) {
            (nextErrors as Record<string, string>)[key] = messages[0];
          }
        }
        setErrors(nextErrors);
      }
      setIsSubmitting(false);
      return;
    }

    setErrors({});
    setIsSubmitting(false);
    router.push('/dashboard/research/courses');
  };

  return (
    <main className="min-h-full bg-[#f1f1f1] px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto w-full max-w-380">
        <div className="mb-3 flex items-center text-[13px] font-medium text-[#50525a]">
          <Image src="/Icons/Path 2-1.svg" alt="Arrow" width={6} height={6} />
          <span className="mx-2">{breadcrumbItems[0].label}</span>
          <Image src="/Icons/Path 2.svg" alt="Arrow" width={6} height={6} />
          <span className="mx-2 text-primary">{breadcrumbItems[1].label}</span>
        </div>

        <h1 className="mb-5 text-[44px] font-bold uppercase leading-[1.05] text-[#12131a]">
          Add Course/Webinar
        </h1>

        <section className="rounded-lg border border-[#d8d8d8] bg-[#efefef] p-4 md:p-6">
          <div className="mb-4 flex justify-end">
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="h-9 rounded-sm border-[#d7d7d7] bg-[#f4f4f8] px-4 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#2b2c35] hover:bg-[#ececf2]"
            >
              <span className="text-[14px] leading-none">+</span>
              Add Course
            </Button>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="space-y-3">
              <FormField label="Course/Webinar  Title" required error={errors.title}>
                <Input
                  value={formData.title}
                  onChange={(event) => {
                    setFormData((current) => ({ ...current, title: event.target.value }));
                    setFieldError('title');
                  }}
                  className="h-11 rounded-md border-[#d5d5d5] bg-white"
                />
              </FormField>

              <FormField label="Instructor Name" required error={errors.instructorName}>
                <Input
                  value={formData.instructorName}
                  onChange={(event) => {
                    setFormData((current) => ({ ...current, instructorName: event.target.value }));
                    setFieldError('instructorName');
                  }}
                  className="h-11 rounded-md border-[#d5d5d5] bg-white"
                />
              </FormField>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-[220px_1fr]">
                <FormField
                  label="Upload Thumbnail"
                  error={errors.thumbnail}
                  helperText="(jpg, png, gif)"
                >
                  <div className="relative overflow-hidden rounded-md border border-dashed border-[#ee9f9a] bg-[#f9dfe0] p-4 text-center">
                    {thumbnailPreview ? (
                      <div className="relative h-24 w-full overflow-hidden rounded">
                        <Image
                          src={thumbnailPreview}
                          alt="Thumbnail preview"
                          fill
                          className="object-cover"
                          sizes="220px"
                        />
                      </div>
                    ) : (
                      <>
                        <Image
                          src="/Icons/backup.svg"
                          alt="Upload"
                          width={18}
                          height={18}
                          className="mx-auto"
                        />
                        <p className="mt-3 text-[13px] text-[#f06557]">
                          Choose a file or drag and drop here
                        </p>
                      </>
                    )}

                    <input
                      type="file"
                      className="absolute inset-0 cursor-pointer opacity-0"
                      accept=".png,.jpg,.jpeg,.gif"
                      title="Upload thumbnail"
                      aria-label="Upload thumbnail"
                      onChange={(event) => {
                        const nextFile = event.target.files?.[0] ?? null;
                        setFormData((current) => ({ ...current, thumbnail: nextFile }));
                        setFieldError('thumbnail');
                      }}
                    />
                  </div>
                </FormField>

                <div className="space-y-3">
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-[1.05fr_0.95fr]">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-[#2b2c35]">
                        Duration
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <Select
                          value={formData.durationHours}
                          onChange={(event) => {
                            setFormData((current) => ({
                              ...current,
                              durationHours: event.target.value,
                            }));
                            setFieldError('durationHours');
                          }}
                          options={DURATION_HOUR_OPTIONS}
                          placeholder="Hours"
                          error={errors.durationHours}
                          className="h-11 rounded-md border-[#d5d5d5]"
                        />
                        <Select
                          value={formData.durationMinutes}
                          onChange={(event) => {
                            setFormData((current) => ({
                              ...current,
                              durationMinutes: event.target.value,
                            }));
                            setFieldError('durationMinutes');
                          }}
                          options={DURATION_MINUTE_OPTIONS}
                          placeholder="Minutes"
                          error={errors.durationMinutes}
                          className="h-11 rounded-md border-[#d5d5d5]"
                        />
                      </div>
                    </div>

                    <FormField label="Type" required error={errors.courseType}>
                      <Select
                        value={formData.courseType}
                        onChange={(event) => {
                          setFormData((current) => ({
                            ...current,
                            courseType: event.target.value,
                          }));
                          setFieldError('courseType');
                        }}
                        options={COURSE_TYPE_SELECT_OPTIONS}
                        placeholder="Course Type"
                        className="h-11 rounded-md border-[#d5d5d5]"
                      />
                    </FormField>
                  </div>

                  <FormField label="Category" required error={errors.category}>
                    <Select
                      value={formData.category}
                      onChange={(event) => {
                        setFormData((current) => ({ ...current, category: event.target.value }));
                        setFieldError('category');
                      }}
                      options={CATEGORY_SELECT_OPTIONS}
                      placeholder="Category"
                      className="h-11 rounded-md border-[#d5d5d5]"
                    />
                  </FormField>
                </div>
              </div>

              <FormField label="Course Description" required error={errors.description}>
                <Textarea
                  value={formData.description}
                  onChange={(event) => {
                    setFormData((current) => ({ ...current, description: event.target.value }));
                    setFieldError('description');
                  }}
                  rows={5}
                  className="resize-none rounded-md border-[#d5d5d5] bg-white"
                  placeholder="Enter a brief overview of the course/webinar content here."
                />
              </FormField>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <FormField label="Schedule" error={errors.schedule}>
                  <Input
                    value={formData.schedule}
                    onChange={(event) => {
                      setFormData((current) => ({ ...current, schedule: event.target.value }));
                      setFieldError('schedule');
                    }}
                    className="h-11 rounded-md border-[#d5d5d5] bg-white"
                    placeholder="e.g. Tuesdays at 14:00 or 12 June 2026"
                  />
                </FormField>

                <FormField label="Target Audience" error={errors.targetAudience}>
                  <Input
                    value={formData.targetAudience}
                    onChange={(event) => {
                      setFormData((current) => ({
                        ...current,
                        targetAudience: event.target.value,
                      }));
                      setFieldError('targetAudience');
                    }}
                    className="h-11 rounded-md border-[#d5d5d5] bg-white"
                    placeholder="e.g. Policy teams, finance analysts"
                  />
                </FormField>
              </div>

              <FormField label="Learning Objectives" error={errors.learningObjectives}>
                <Textarea
                  value={formData.learningObjectives}
                  onChange={(event) => {
                    setFormData((current) => ({
                      ...current,
                      learningObjectives: event.target.value,
                    }));
                    setFieldError('learningObjectives');
                  }}
                  rows={4}
                  className="resize-none rounded-md border-[#d5d5d5] bg-white"
                  placeholder="List the outcomes or capabilities learners should gain."
                />
              </FormField>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="m-0 text-[14px] font-medium text-[#2b2c35]">Modules</h2>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="h-8 rounded-sm border-[#d7d7d7] bg-[#f4f4f8] px-4 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#2b2c35] hover:bg-[#ececf2]"
                  >
                    <span className="text-[14px] leading-none">+</span>
                    Add Modules
                  </Button>
                </div>

                <div className="rounded-md border border-[#d5d5d5] bg-white px-4 py-14 text-center">
                  <p className="text-[32px] text-[#666874]">No modules Added yet</p>
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    className="mt-4 h-8 min-w-22 rounded-sm bg-[#63677a] px-4 text-[10px] font-semibold uppercase tracking-[0.04em] text-white hover:bg-[#4f5363]"
                  >
                    Add Module
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  type="submit"
                  isLoading={isSubmitting}
                  className="h-9 min-w-24 rounded-md bg-[#f06052] px-5 text-[11px] font-semibold uppercase tracking-[0.04em] text-white hover:bg-[#d84f42]"
                >
                  Publish
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => router.push('/dashboard/research')}
                  className="h-9 min-w-24 rounded-md bg-[#2e2f3a] px-5 text-[11px] font-semibold uppercase tracking-[0.04em] text-white hover:bg-[#21222a]"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </form>
        </section>

        <section className="mt-7">
          <h2 className="mb-3 text-[32px] font-semibold text-[#20222b]">Modules</h2>
          <div className="h-px w-full bg-[#d7d7d7]" />
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {COURSE_MODULES_PREVIEW.map((item) => (
              <CourseModulePreviewCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
