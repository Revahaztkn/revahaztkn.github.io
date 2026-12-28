"use client";

import { m } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

let hasNavigated = false;

/** Eases pages in on client navigation. The first page load is shown at once, so it never waits for JavaScript. */
export default function Template({ children }: { children: ReactNode }) {
  const [animate] = useState(() => hasNavigated);
  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <m.div
      initial={animate ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </m.div>
  );
}
