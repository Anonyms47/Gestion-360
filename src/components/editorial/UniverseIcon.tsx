import { Briefcase, CalendarDays, GraduationCap, HeartHandshake, Lightbulb, Trophy, type LucideProps } from "lucide-react";
import type { UniverseId } from "@/lib/content/schema";

/** Iconographie linéaire des univers de la charte (un seul style d'icônes). */
const icons: Record<UniverseId, React.ComponentType<LucideProps>> = {
  formation: GraduationCap,
  entrepreneuriat: Lightbulb,
  insertion: Briefcase,
  competitions: Trophy,
  "bien-etre": HeartHandshake,
  evenements: CalendarDays,
};

export function UniverseIcon({ id, className }: { id: UniverseId; className?: string }) {
  const Icon = icons[id];
  return <Icon aria-hidden="true" strokeWidth={1.5} className={className} />;
}
