export interface OTPInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
  length?: number; // default: 6
  disabled?: boolean;
  success?:boolean;
  successComponent?: any;
  onClick?:()=> void
}