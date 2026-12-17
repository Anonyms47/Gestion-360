import { CalendarDays, ChartColumnIncreasing, GraduationCap, HeartPulse, Trophy, Users, type LucideProps } from "lucide-react";
import type { UniverseId } from "@/lib/content/schema";

/** Iconographie linéaire des univers, alignée sur la planche BPG (un seul style d'icônes). */
const icons: Record<UniverseId, React.ComponentType<LucideProps>> = {
  formation: GraduationCap,
  entrepreneuriat: ChartColumnIncreasing,
  insertion: Users,
  competitions: Trophy,
  "bien-etre": HeartPulse,
  evenements: CalendarDays,
};

export function UniverseIcon({ id, className }: { id: UniverseId; className?: string }) {
  const Icon = icons[id];
  return <Icon aria-hidden="true" strokeWidth={1.5} className={className} />;
}
