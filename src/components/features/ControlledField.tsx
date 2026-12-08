
import {
  Controller,
  type FieldValues,
} from "react-hook-form";

import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import SelectField from "@/components/features/Select";
import type { ControlledFieldProps } from "@/types/Form";

export function ControlledField<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  type = "text",
  options,
}: ControlledFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <div className="space-y-1.5">
          <Label htmlFor={name}>{label}</Label>

          {type === "textarea" ? (
            <Textarea
              {...field}
              id={name}
              placeholder={placeholder}
              className="min-h-[84px] resize-none"
              aria-invalid={!!error}
            />
          ) : type === "select" ? (
            <SelectField
              id={name}
              value={typeof field.value === "string" ? field.value : ""}
              onChange={field.onChange}
              onBlur={field.onBlur}
              placeholder={placeholder}
              ariaLabel={label}
              options={options ?? []}
            />
          ) : (
            <Input
              {...field}
              id={name}
              type={type}
              placeholder={placeholder}
              aria-invalid={!!error}
            />
          )}

          {error && (
            <p className="text-xs text-destructive">
              {error.message}
            </p>
          )}
        </div>
      )}
    />
  );
}
