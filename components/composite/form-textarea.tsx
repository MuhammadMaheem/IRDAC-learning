import { FormField } from './form-field';
import { Textarea } from '@/components/ui';

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  required?: boolean;
  error?: string;
  helperText?: string;
  wrapperClassName?: string;
}

export function FormTextarea({
  label,
  required,
  error,
  helperText,
  wrapperClassName,
  ...props
}: FormTextareaProps) {
  if (!label) {
    return <Textarea {...props} error={error} />;
  }

  return (
    <FormField
      label={label}
      required={required}
      error={error}
      helperText={helperText}
      className={wrapperClassName}
    >
      <Textarea {...props} error={undefined} />
    </FormField>
  );
}
