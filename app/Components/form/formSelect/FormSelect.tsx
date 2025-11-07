/* eslint-disable react/jsx-props-no-spreading */
import { Controller, type FieldValues } from "react-hook-form";
import Select from "react-select";
import "./FormSelect.css";
import { type FormSelectProps } from "./types";

function FormSelect<TFieldValues extends FieldValues>({
  label,
  subLabel,
  bottomLabel,
  control,
  name,
  placeholder,
  options,
  formState,
  rules,
  disabled,
  multi,
  defaultValue,
  onChange: customOnChange,
}: FormSelectProps<TFieldValues>) {
  return (
    <div className="FormSelect">
      <label className="text-sm font-normal" htmlFor={String(name)}>
        {label}
      </label>
      {subLabel && <p className="subLabel">{subLabel}</p>}
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field: { onChange, onBlur, value } }) => (
          <Select
            options={options}
            onChange={(val) => {
              onChange(val); // Update react-hook-form
              if (customOnChange) {
                customOnChange(val); // Call your custom onChange
              }
            }}
            value={value}
            onBlur={onBlur}
            placeholder={placeholder}
            isDisabled={disabled}
            isMulti={multi}
            defaultInputValue={defaultValue}
          />
        )}
      />
      {bottomLabel && <p className="bottom-label">{bottomLabel}</p>}
      {formState.errors[name] && (
        <p className="text-red-500 text-sm font-normal">
          {formState.errors[name]?.message?.toString()}
        </p>
      )}
    </div>
  );
}

export default FormSelect;
