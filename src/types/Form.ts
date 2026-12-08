import type { Control, FieldValues, Path } from "react-hook-form"

import type { SelectOption } from "@/types/Select"

export type ControlledFieldType =
  | "text"
  | "email"
  | "password"
  | "date"
  | "textarea"
  | "select"

export interface ControlledFieldProps<T extends FieldValues> {
  control: Control<T>
  name: Path<T>
  label: string
  placeholder?: string
  type?: ControlledFieldType
  options?: SelectOption[]
}

export interface SelectFieldProps {
  id?: string
  value?: string
  defaultValue?: string
  placeholder?: string
  options: SelectOption[]
  className?: string
  onChange?: (value: string) => void
  onBlur?: () => void
  ariaLabel?: string
}
