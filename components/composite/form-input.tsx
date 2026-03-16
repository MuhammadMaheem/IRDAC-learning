import { FormField } from './form-field';
import { Input } from '@/components/ui';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
  error?: string;
  helperText?: string;
  wrapperClassName?: string;
}

export function FormInput({
  label,
  required,
  error,
  helperText,
  wrapperClassName,
  ...props
}: FormInputProps) {
  if (!label) {
    return <Input {...props} error={error} />;
  }

  return (
    <FormField
      label={label}
      required={required}
      error={error}
      helperText={helperText}
      className={wrapperClassName}
    >
      <Input {...props} error={undefined} />
    </FormField>
  );
}
