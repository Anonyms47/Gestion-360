import { ViewTransition } from "react";

/**
 * Le gabarit est recréé à chaque navigation : React y déclenche la sortie de
 * l'ancienne page et l'entrée de la nouvelle (voir globals.css, .page-in/.page-out).
 * Sans support des View Transitions, la navigation reste instantanée.
 */
export default function PublicTemplate({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
