type PropType = {
  name: string;
  id: any;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

const DormCheckBox = ({ label, name, onChange, checked, id }: PropType) => {
  const handleCheckboxChange = (event: any) => {
    const isChecked = event.target.checked;
    if (onChange) {
      onChange(isChecked);
    }
  };

  return (
    <label>
      <input
        className="accent-primary"
        type="checkbox"
        checked={checked}
        onChange={handleCheckboxChange}
      />
      {label}
    </label>
  );
};

export default DormCheckBox;
