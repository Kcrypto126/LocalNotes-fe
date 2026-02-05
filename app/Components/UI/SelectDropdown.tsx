import React from 'react';
import { Icon } from '@iconify/react';

interface SelectDropdownNativeProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  icon?: React.ReactNode;
}

const SelectDropdown: React.FC<SelectDropdownNativeProps> = ({
  label,
  options,
  value,
  onChange,
  icon,
}) => {
  return (
    <div className="relative inline-block">
      {/* visual wrapper – same look as before */}
      <div className="flex items-center justify-between gap-2 px-4 w-40 py-1 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:border-emerald-400 transition-colors pointer-events-none">
        <div className="flex items-center gap-2">
          {icon}
          <span className="truncate">{value || label}</span>
        </div>
        <Icon icon="lucide:chevron-down" className="w-4 h-4" />
      </div>

      {/* native select – absolutely positioned to avoid layout shift */}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectDropdown;