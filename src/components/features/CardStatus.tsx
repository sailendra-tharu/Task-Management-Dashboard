
import { Card, CardContent } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { Text } from "@/components/features/Text";
import type { StatCardProps } from "@/types/Components";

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

export function StatCardSkeleton() {
  return (
    <Card aria-hidden="true" className="rounded-2xl border border-slate-100 bg-white shadow-none">
      <CardContent className="text-left">
        <div className="flex items-start justify-between">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="size-11 rounded-xl" />
        </div>
        <Skeleton className="mt-4 h-10 w-14" />
      </CardContent>
    </Card>
  );
}
