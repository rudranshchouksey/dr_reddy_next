"use client";

import { useRive } from "@rive-app/react-canvas";
import { CSSProperties, useEffect, useRef } from "react";

type PlayMode = "hover" | "inView" | "hoverById";

interface RiveAnimationProps {
  src: string;
  parentElementStyle?: CSSProperties;
  childElementStyle?: CSSProperties;
  playMode?: PlayMode;
  viewState?: boolean;
  triggerId?: string; // New: ID of the HTML element to attach hover event
}

const defaultStyle = { width: "100%", height: "100%" };

export default function RiveAnimation({
  src,
  parentElementStyle = {},
  childElementStyle = defaultStyle,
  playMode = "hover",
  viewState = false,
  triggerId,
}: RiveAnimationProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { RiveComponent, rive } = useRive({
    src,
    autoplay: playMode === "inView" && viewState,
  });

  useEffect(() => {
    if (!rive) return;

    // For playMode = "hoverById", use provided triggerId
    if (playMode === "hoverById" && triggerId) {
      const triggerElement = document.getElementById(triggerId);
      if (!triggerElement) return;

      const handleMouseEnter = () => rive.play();
      const handleMouseLeave = () => rive.reset();

      triggerElement.addEventListener("mouseenter", handleMouseEnter);
      triggerElement.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        triggerElement.removeEventListener("mouseenter", handleMouseEnter);
        triggerElement.removeEventListener("mouseleave", handleMouseLeave);
      };
    }

    // Default hover behavior
    if (playMode === "hover" && containerRef.current) {
      const node = containerRef.current;
      const handleMouseEnter = () => rive.play();
      const handleMouseLeave = () => rive.reset();

      node.addEventListener("mouseenter", handleMouseEnter);
      node.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        node.removeEventListener("mouseenter", handleMouseEnter);
        node.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, [rive, playMode, triggerId]);
  // InView animation play
  useEffect(() => {
    if (playMode !== "inView" || !rive) return;

    if (viewState) {
      rive.play();
    } else {
      rive.pause();
    }
  }, [viewState, rive, playMode]);


  return (
    <div ref={containerRef} style={parentElementStyle}>
      <RiveComponent style={childElementStyle} />
    </div>
  );
}