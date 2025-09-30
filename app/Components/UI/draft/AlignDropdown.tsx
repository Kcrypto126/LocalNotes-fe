import React, { useState } from "react";
import { Icon } from "@iconify/react";

interface AlignDropdownProps {
  onChange: (align: "left" | "center" | "right" | "justify") => void;
}

const AlignDropdown: React.FC<AlignDropdownProps> = ({ onChange }) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<"left" | "center" | "right" | "justify">("left");

  const options = [
    { value: "left", icon: "hugeicons:text-align-left-01" },
    { value: "center", icon: "hugeicons:text-align-center" },
    { value: "right", icon: "hugeicons:text-align-right-01" },
    { value: "justify", icon: "hugeicons:text-align-justify" },
  ];

  const handleSelect = (value: "left" | "center" | "right" | "justify") => {
    setSelected(value);
    onChange(value);
    setOpen(false);
  };

  return (
    <div className="relative inline-block">
      {/* Trigger */}
      <button
        className="p-2 bg-white"
        onClick={() => setOpen(!open)}
      >
        <Icon icon={options.find((o) => o.value === selected)?.icon || ""} />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute z-10 mt-1 bg-white border rounded shadow-md">
          {options.map((opt) => (
            <button
              key={opt.value}
              className="flex items-center gap-2 p-2 hover:bg-gray-100 w-full"
              onClick={() => handleSelect(opt.value as any)}
            >
              <Icon icon={opt.icon} /> {opt.value}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AlignDropdown;
