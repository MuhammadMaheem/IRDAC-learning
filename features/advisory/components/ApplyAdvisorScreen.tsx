'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';
import { FileUpload, FormInput, FormSection, FormTextarea } from '@/components/composite';
import {
  APPLY_ADVISOR_DRAFT_KEY,
  APPLY_ADVISOR_INITIAL_DATA,
  APPLY_BREADCRUMB_ITEMS,
} from '../constants/advisory.constants';
import { ApplyAdvisorFormData } from '../types/advisory.types';
import { AdvisoryBreadcrumb } from './AdvisoryBreadcrumb';

export function ApplyAdvisorScreen() {
  const router = useRouter();
  const [form, setForm] = useState<ApplyAdvisorFormData>(APPLY_ADVISOR_INITIAL_DATA);
  const [attachment, setAttachment] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    const savedDraft = localStorage.getItem(APPLY_ADVISOR_DRAFT_KEY);
    if (!savedDraft) return;

    try {
      const parsed = JSON.parse(savedDraft) as ApplyAdvisorFormData;
      setForm((prev) => ({ ...prev, ...parsed }));
      setStatusMessage('Draft restored.');
    } catch {
      setStatusMessage('');
    }
  }, []);

  const updateField = (field: keyof ApplyAdvisorFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const saveDraft = () => {
    localStorage.setItem(APPLY_ADVISOR_DRAFT_KEY, JSON.stringify(form));
    setStatusMessage('Draft saved successfully.');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage('');

    try {
      const response = await fetch('/api/advisory/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form, attachmentName: attachment?.name }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit advisor application.');
      }

      localStorage.removeItem(APPLY_ADVISOR_DRAFT_KEY);
      router.push('/advisory');
    } catch {
      setStatusMessage('Unable to submit now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-full bg-[#f1f1f1] px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto w-full max-w-[1400px]">
        <AdvisoryBreadcrumb items={[APPLY_BREADCRUMB_ITEMS[0], APPLY_BREADCRUMB_ITEMS[1]]} />

        <h1 className="mb-6 text-[42px] font-bold uppercase leading-none text-[#1a1a1a] sm:text-[32px]">
          Apply As An Advisor
        </h1>

        <form onSubmit={handleSubmit} className="space-y-8">
          <FormSection>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
              <div className="space-y-4">
                <FormInput
                  label="Full Name"
                  required
                  placeholder="Enter your name"
                  value={form.fullName}
                  onChange={(event) => updateField('fullName', event.target.value)}
                />
                <FormInput
                  label="Phone Number"
                  required
                  placeholder="+123-345-678"
                  value={form.phoneNumber}
                  onChange={(event) => updateField('phoneNumber', event.target.value)}
                />

                <div className="space-y-2">
                  <p className="text-sm font-medium text-[#1a1a1a]">Profile</p>
                  <FormInput
                    label=""
                    aria-label="LinkedIn Profile URL"
                    placeholder="LinkedIn profile Url"
                    value={form.linkedInUrl}
                    onChange={(event) => updateField('linkedInUrl', event.target.value)}
                  />
                  <FormInput
                    label=""
                    aria-label="Personal Website"
                    placeholder="Personal website(optional)"
                    value={form.websiteUrl}
                    onChange={(event) => updateField('websiteUrl', event.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <FormInput
                  label="Email Address"
                  required
                  placeholder="Enter your email"
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                />

                <div className="pt-1">
                  <FileUpload file={attachment} onFileChange={setAttachment} />
                </div>
              </div>
            </div>
          </FormSection>

          <FormSection title="2. Professional Details">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
              <div className="space-y-4">
                <FormInput
                  label="Current Job Title"
                  required
                  placeholder="Current Job Title"
                  value={form.currentJobTitle}
                  onChange={(event) => updateField('currentJobTitle', event.target.value)}
                />
                <FormInput
                  label="Industry"
                  required
                  placeholder="Select Industry"
                  value={form.industry}
                  onChange={(event) => updateField('industry', event.target.value)}
                />
                <FormTextarea
                  label="Short Bio"
                  required
                  placeholder="150-300 words recommended"
                  rows={4}
                  value={form.professionalBio}
                  onChange={(event) => updateField('professionalBio', event.target.value)}
                />
              </div>

              <div className="space-y-4">
                <FormInput
                  label="Company Name"
                  required
                  placeholder="Years of Experience"
                  value={form.companyName}
                  onChange={(event) => updateField('companyName', event.target.value)}
                />
                <FormInput
                  label="Areas of Expertise"
                  required
                  placeholder="Select Customer"
                  value={form.areasOfExpertise}
                  onChange={(event) => updateField('areasOfExpertise', event.target.value)}
                />
              </div>
            </div>
          </FormSection>

          <FormSection title="3. Credentials">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
              <div className="space-y-4">
                <FormInput
                  label="Education"
                  placeholder="Education"
                  value={form.education}
                  onChange={(event) => updateField('education', event.target.value)}
                />
                <FormInput
                  label="Certifications"
                  placeholder="Awards/Recognition"
                  value={form.certifications}
                  onChange={(event) => updateField('certifications', event.target.value)}
                />
                <FormTextarea
                  label="Short Bio"
                  required
                  placeholder="150-300 words recommended"
                  rows={4}
                  value={form.credentialsBio}
                  onChange={(event) => updateField('credentialsBio', event.target.value)}
                />
              </div>

              <div className="space-y-4">
                <FormInput
                  label="Hourly Rate"
                  placeholder="Years of Experience"
                  value={form.hourlyRate}
                  onChange={(event) => updateField('hourlyRate', event.target.value)}
                />

                <div className="space-y-2">
                  <p className="text-sm font-medium text-[#1a1a1a]">Availability</p>
                  <div className="grid grid-cols-2 gap-3">
                    <FormInput
                      label=""
                      aria-label="Week"
                      placeholder="Week"
                      value={form.availabilityWeek}
                      onChange={(event) => updateField('availabilityWeek', event.target.value)}
                    />
                    <FormInput
                      label=""
                      aria-label="Time"
                      placeholder="Time"
                      value={form.availabilityTime}
                      onChange={(event) => updateField('availabilityTime', event.target.value)}
                    />
                  </div>
                </div>

                <FormInput
                  label="Time Zone"
                  placeholder="Select Time Zone"
                  value={form.timeZone}
                  onChange={(event) => updateField('timeZone', event.target.value)}
                />
              </div>
            </div>
          </FormSection>

          <div className="flex flex-wrap items-center gap-3 pb-2">
            <Button
              type="submit"
              size="sm"
              isLoading={isSubmitting}
              className="min-h-[40px] min-w-[140px] rounded-[6px] bg-primary text-[12px] uppercase tracking-[0.04em] text-white hover:bg-primary-dark"
            >
              Submit
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={saveDraft}
              className="min-h-[40px] min-w-[140px] rounded-[6px] bg-[#1a1a1a] text-[12px] uppercase tracking-[0.04em] text-white hover:bg-black"
            >
              Safe Draft
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => router.push('/advisory')}
              className="min-h-[40px] min-w-[140px] rounded-[6px] bg-[#595967] text-[12px] uppercase tracking-[0.04em] text-white hover:bg-[#4c4c59]"
            >
              Cancel
            </Button>
          </div>

          {statusMessage ? <p className="text-sm text-[#6b6b6b]">{statusMessage}</p> : null}
        </form>
      </div>
    </main>
  );
}
