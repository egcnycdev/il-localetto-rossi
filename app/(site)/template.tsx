import type { ReactNode } from "react";
import { Curtain } from "@/components/site/Curtain";

/** Remounts on every page change, so the red wall lifts off each new page. */
export default function Template({ children }: { children: ReactNode }) {
  return <><Curtain />{children}</>;
}
