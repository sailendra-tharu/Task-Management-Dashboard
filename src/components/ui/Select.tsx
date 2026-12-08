import { ChevronDown } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/Utils";

function Select({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        data-slot="select"
        className={cn(
          "h-[52px] w-full appearance-none rounded-xl border border-slate-300 bg-white pl-4 pr-10 text-base font-medium text-slate-900 outline-none transition-colors focus:border-violet-400 focus:ring-2 focus:ring-violet-100 disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-slate-900"
        strokeWidth={2.5}
      />
    </div>
  );
}

export { Select };
