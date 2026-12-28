"use client";

import { useEffect, useState } from "react";

let arrived = false;

/** Skipped on the first page someone lands on. Decorative, and never blocks a tap. */
export function Curtain() {
  const [show] = useState(() => arrived);
  useEffect(() => { arrived = true; }, []);
  return show ? <div className="curtain" aria-hidden /> : null;
}
