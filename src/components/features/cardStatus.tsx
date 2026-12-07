
import { Card, CardContent } from "@/components/ui/card";
import { Text } from "@/components/features/text";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  iconColor,
  iconBg,
}: StatCardProps) {
  return (
    <Card className="rounded-2xl border border-slate-100 bg-white shadow-none transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <CardContent className="text-left">
        <div className="flex items-start justify-between">
          <Text variant="label" size="base" weight="semibold" className="tracking-tight text-slate-700">
            {title}
          </Text>

          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBg}`}
          >
            <Icon size={21} className={iconColor} />
          </div>
        </div>

        <Text
          variant="h2"
          size="4xl"
          weight="bold"
          className={`mt-4 tracking-tight ${iconColor}`}
        >
          {value}
        </Text>
      </CardContent>
    </Card>
  );
}
