import type { LucideIcon } from "lucide-react"
import type { ElementType, HTMLAttributes } from "react"

export interface StatCardProps {
  title: string
  value: number
  icon: LucideIcon
  iconColor: string
  iconBg: string
}

export interface HeaderProps {
  userInitials?: string
  onThemeToggle?: () => void
  onNotificationsClick?: () => void
}

export interface DashboardTitleProps {
  onAddTask?: () => void
}

export interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  ariaLabel?: string
}

export type TextVariant = "h1" | "h2" | "h3" | "body" | "small" | "muted" | "label"
export type TextSize = "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl"
export type TextWeight = "normal" | "medium" | "semibold" | "bold"

export interface TextProps extends HTMLAttributes<HTMLElement> {
  variant?: TextVariant
  as?: ElementType
  size?: TextSize
  weight?: TextWeight
}
