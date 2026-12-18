"use client";

import { useEffect } from "react";

/** Opens the "On this page" list on wide screens, as the export does; on phones it stays folded. */
export function OpenTocOnDesktop() {
  useEffect(() => {
    const details = document.querySelector<HTMLDetailsElement>(".doc-toc details");
    if (details && matchMedia("(min-width:1024px)").matches) details.open = true;
  }, []);
  return null;
}
