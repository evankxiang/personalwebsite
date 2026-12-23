"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { makeEnv } from "../backdrop/env";

/** The tree of life behind the page. Drawn in the browser, and redrawn to fit each page. */
export default function Backdrop() {
  const host = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let gone = false;
    const env = makeEnv();
    import("../backdrop/tree").then((tree) => { if (!gone) tree.default(el, env); });
    return () => { gone = true; env.destroy(); el.replaceChildren(); };
  }, [pathname]);

  return <div ref={host} className="backdrop" aria-hidden="true" />;
}
