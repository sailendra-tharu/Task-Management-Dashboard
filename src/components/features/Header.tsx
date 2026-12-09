import { Bell, Check, Moon } from "lucide-react";
import { motion } from "framer-motion";

import { Text } from "@/components/features/Text";
import { Button } from "@/components/ui/Button";
import type { HeaderProps } from "@/types/Components";

export function Header({
  userInitials = "SK",
  onThemeToggle,
  onNotificationsClick,
}: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 flex h-[70px] w-full items-center justify-between border-b border-purple-100 bg-header-surface px-5"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-700 text-white">
          <Check size={25} strokeWidth={2.5} />
        </div>

        <Text variant="h2" as="span" size="2xl" weight="bold" className="tracking-tight text-slate-900">
          TaskFlow
        </Text>
      </div>

      <div className="flex items-center gap-4">
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          onClick={onThemeToggle}
          aria-label="Toggle theme"
          className="size-11 rounded-xl border-slate-200 bg-white text-slate-800 hover:bg-slate-100"
        >
          <Moon size={21} />
        </Button>

        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          onClick={onNotificationsClick}
          aria-label="Notifications"
          className="relative size-11 rounded-xl border-slate-200 bg-white text-slate-800 hover:bg-slate-100"
        >
          <Bell size={21} />

          <span className="absolute right-3 top-2 h-2 w-2 rounded-full bg-red-500" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon-lg"
          aria-label="User profile"
          className="relative size-12 rounded-full border-2 border-white bg-purple-700 text-sm font-semibold text-white shadow-sm hover:bg-purple-800 hover:text-white"
        >
          <Text variant="label" as="span" weight="semibold" className="text-white">
            {userInitials}
          </Text>

          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
        </Button>
      </div>
    </motion.header>
  );
}
