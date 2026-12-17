import { Tag } from "@/components/ui/Tag";
import { eventStatuses } from "@/content/taxonomy";
import type { EventStatus as S } from "@/lib/content/schema";

export function EventStatus({ status }: { status: S }) {
  const s = eventStatuses[status];
  return <Tag tone={s.tone}>{s.label}</Tag>;
}
