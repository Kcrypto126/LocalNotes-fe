import type { UseFormRegister, FieldValues, FormState, Path } from "react-hook-form";



export type FormInputProps<TFieldValues extends FieldValues> = {
  color?: string;
  label?: string;
  subLabel?: string;
  bottomLabel?: string;
  type: string;
  register: UseFormRegister<TFieldValues>;
  name: Path<TFieldValues>;
  placeholder?: string;
  defaultValue?: string;
  formState: FormState<TFieldValues>;
  rules?: Record<string, any>;
  disabled?: boolean;
  small?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};
