'use client';

import { useMemo, useState } from 'react';
import { Button, Input, Select, Textarea } from '@/components/ui';
import { FormField } from '@/components/composite';
import { useAdvisoryServices } from '@/features/advisory/queries/use-advisory-services';

type InquiryField = 'name' | 'email' | 'phone' | 'message' | 'advisoryServiceId';

type InquiryFormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
  advisoryServiceId: string;
};

type ServiceOption = {
  id: string;
  title: string;
};

const initialState: InquiryFormState = {
  name: '',
  email: '',
  phone: '',
  message: '',
  advisoryServiceId: '',
};

export function AdvisoryInquiryForm() {
  const [formData, setFormData] = useState<InquiryFormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<InquiryField, string>>>({});
  const [formMessage, setFormMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const servicesQuery = useAdvisoryServices({ page: 1, pageSize: 50 });

  const serviceOptions = useMemo(() => {
    const services = Array.isArray(servicesQuery.data?.data)
      ? (servicesQuery.data.data as ServiceOption[])
      : [];

    return services.map((service) => ({
      value: service.id,
      label: service.title,
    }));
  }, [servicesQuery.data]);

  const updateField = (field: InquiryField, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormMessage(null);
    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/advisory/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || undefined,
          message: formData.message,
          advisoryServiceId: formData.advisoryServiceId || undefined,
        }),
      });

      const body = await response.json().catch(() => ({}));

      if (!response.ok) {
        const nextErrors: Partial<Record<InquiryField, string>> = {};
        if (Array.isArray(body.errors)) {
          for (const error of body.errors) {
            if (error?.path && error?.message) {
              nextErrors[error.path as InquiryField] = error.message;
            }
          }
        }
        setErrors(nextErrors);
        setFormMessage(body.message ?? 'Unable to submit inquiry right now.');
        return;
      }

      setFormData(initialState);
      setFormMessage(body.message ?? 'Inquiry submitted successfully.');
    } catch {
      setFormMessage('Unable to submit inquiry right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rounded-lg border border-[#d8d8d8] bg-white p-5 shadow-sm md:p-6">
      <div className="mb-5">
        <h3 className="text-[24px] font-bold text-[#1a1a1a]">Request Advisory</h3>
        <p className="mt-2 max-w-[760px] text-[14px] leading-[1.75] text-[#5f636d]">
          Share your requirements and the team will follow up with the right advisory support.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField label="Full Name" required error={errors.name}>
            <Input
              value={formData.name}
              onChange={(event) => updateField('name', event.target.value)}
              className="h-11 rounded-md border-[#d5d5d5] bg-white"
              placeholder="Enter your full name"
            />
          </FormField>

          <FormField label="Email Address" required error={errors.email}>
            <Input
              type="email"
              value={formData.email}
              onChange={(event) => updateField('email', event.target.value)}
              className="h-11 rounded-md border-[#d5d5d5] bg-white"
              placeholder="Enter your email"
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField label="Phone Number" error={errors.phone}>
            <Input
              value={formData.phone}
              onChange={(event) => updateField('phone', event.target.value)}
              className="h-11 rounded-md border-[#d5d5d5] bg-white"
              placeholder="Optional"
            />
          </FormField>

          <FormField label="Advisory Service" error={errors.advisoryServiceId}>
            <Select
              value={formData.advisoryServiceId}
              onChange={(event) => updateField('advisoryServiceId', event.target.value)}
              options={serviceOptions}
              placeholder={servicesQuery.isLoading ? 'Loading services...' : 'Select a service'}
              className="h-11 rounded-md border-[#d5d5d5]"
              disabled={servicesQuery.isLoading || serviceOptions.length === 0}
            />
          </FormField>
        </div>

        <FormField label="Message" required error={errors.message}>
          <Textarea
            value={formData.message}
            onChange={(event) => updateField('message', event.target.value)}
            rows={5}
            className="resize-none rounded-md border-[#d5d5d5] bg-white"
            placeholder="Describe the support you need."
          />
        </FormField>

        {formMessage ? (
          <p className="text-sm text-[#4c5563]">{formMessage}</p>
        ) : null}

        <Button
          type="submit"
          isLoading={isSubmitting}
          className="min-h-[42px] rounded-[4px] bg-primary px-5 text-[11px] font-bold uppercase tracking-[0.04em] text-white hover:bg-primary-dark"
          size="sm"
        >
          Submit Inquiry
        </Button>
      </form>
    </section>
  );
}