import { type Control, type FieldValues, type FormState, type Path } from "react-hook-form";

type Option = { label: string; value: string };

export interface FormSelectProps<TFieldValues extends FieldValues> {
  color?: "white" | "blue";
  label?: string;
  subLabel?: string;
  bottomLabel?: string;
  control: Control<TFieldValues> 
  name: Path <TFieldValues>;
  placeholder?: string;
  options:any;
  formState: FormState<TFieldValues>;
  rules: any;
  disabled?: boolean;
  multi?: boolean;
  small?: boolean;
  defaultValue?: any;
  onChange?:(value:any)=> void;
};
