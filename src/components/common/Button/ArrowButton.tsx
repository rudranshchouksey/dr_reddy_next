/* eslint-disable @next/next/no-img-element */
import React, {
  forwardRef,
  useEffect,
  useRef,
  useState,
  useImperativeHandle,
} from "react";
import { Box } from "@mui/material";
import { styles } from "./styles";

import arrowLeft from "@/assets/images/arrow-left-solid.svg";
import arrowRight from "@/assets/images/arrow-right-solid.svg";
import arrowLeftDisabled from "@/assets/images/left-disable.png";
import arrowRightDisabled from "@/assets/images/right-disable.png";

type ArrowButtonProps = {
  direction: "left" | "right";
  className?: string;
};

const ArrowButton = forwardRef<HTMLButtonElement, ArrowButtonProps>(
  ({ direction, className }, ref) => {
    const innerRef = useRef<HTMLButtonElement>(null);
    const [isLocked, setIsLocked] = useState(false);

    // 🔁 Forward innerRef to external ref
    useImperativeHandle(ref, () => innerRef.current as HTMLButtonElement);

    useEffect(() => {
      const target = innerRef.current;
      if (!target) return;

      const observer = new MutationObserver(() => {
        setIsLocked(target.classList.contains("swiper-button-lock"));
      });

      observer.observe(target, {
        attributes: true,
        attributeFilter: ["class"],
      });

      setIsLocked(target.classList.contains("swiper-button-lock"));

      return () => observer.disconnect();
    }, []);

    const icon =
      direction === "left"
        ? isLocked
          ? arrowLeftDisabled.src
          : arrowLeft.src
        : isLocked
        ? arrowRightDisabled.src
        : arrowRight.src;

    return (
      <Box
        ref={innerRef}
        component="button"
        className={className}
        sx={{
          ...styles.circleButtonContainer,
          "&.swiper-button-lock": {
            backgroundColor: "#F5F5F5",
            border: "1px solid #DBDBDB",
            boxShadow: "none",
          },
        }}
      >
        <img src={icon} alt={`${direction} arrow`} width="21px"/>
      </Box>
    );
  }
);

ArrowButton.displayName = "ArrowButton";

export default ArrowButton;
