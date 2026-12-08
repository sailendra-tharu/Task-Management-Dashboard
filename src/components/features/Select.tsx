
import { Select } from "@/components/ui/Select";
import { cn } from "@/lib/Utils";
import type { SelectFieldProps } from "@/types/Form";

const SelectField = ({
  value,
  id,
  defaultValue,
  placeholder,
  options,
  className,
  onChange,
  onBlur,
  ariaLabel = "Select an option",
}: SelectFieldProps) => {
  return (
    <Select
      id={id}
      aria-label={ariaLabel}
      value={value}
      defaultValue={defaultValue}
      onChange={(event) => onChange?.(event.target.value)}
      onBlur={onBlur}
      className={cn(
        "h-[53px] rounded-[14px] border-dashboard-border bg-white text-base text-select-text shadow-none focus:ring-0",
        className,
      )}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((option) => (
        <option key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
    </Select>
  );
};

export default SelectField;
