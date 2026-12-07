
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type { SelectOption } from "@/types/select";

type SelectFieldProps = {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  options: SelectOption[];
  className?: string;
  onChange?: (value: string) => void;
  ariaLabel?: string;
};

const SelectField = ({
  value,
  defaultValue,
  placeholder,
  options,
  className,
  onChange,
  ariaLabel = "Select an option",
}: SelectFieldProps) => {
  return (
    <Select
      aria-label={ariaLabel}
      value={value}
      defaultValue={defaultValue}
      onChange={(event) => onChange?.(event.target.value)}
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
