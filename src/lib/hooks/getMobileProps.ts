"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SxProps } from "@mui/material";

export type LinkTarget = "_blank" | "_self" | "_parent" | "_top";
interface MobileProps {
  href: string;
  sx?: SxProps;
  target?: LinkTarget;
  rel?: string;
}

export function useMobileProps<T extends MobileProps>(props: T): (T & { component: typeof Link; sx?: SxProps }) | object {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const isMobile = isClient && typeof window !== 'undefined' && window.innerWidth < 768;

  if (!isMobile) return {};

  return {
    ...props,
    component: Link,
    sx: { display: "flex", ...(props.sx || {}) },
    ...(props.target ? { target: props.target } : {}),
    ...(props.target === "_blank" ? { rel: props.rel || "noopener noreferrer" } : {}),
  };
}