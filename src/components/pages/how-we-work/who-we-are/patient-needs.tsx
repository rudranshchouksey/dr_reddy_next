/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
'use client'

import ReddyCarousel from "@/components/common/Carousel";
import ReddyTypography from "@/components/common/ReddyTypography";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import React, { useRef } from "react";
import "../../../../assets/styles/patient-needs.scss";
import RiveAnimation from "@/components/common/RiveAnimation";
import rightBtn from "@/assets/images/arrow-right-solid.svg"
import Link from "next/link";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";
import { getRivUrlByIndex } from "@/lib/constants/riveAnimations";

export type PatientNeedsProps = {
  headline: string;
  items: {
    fields: {
      cta: {
        url: string,
        title: string
      }[],
      title: string;
    }
  }[];
};

const MotionBox = motion(Box);

const PatientNeeds = ({ headline, items }: PatientNeedsProps) => {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const { ref, inView } = useInViewOnce(0.1);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  
  const renderSlides = () =>
    items.slice(0, 4).map((item, i) => (
      <Link
        key={i}
        href={removeInternalPrefix(item.fields.cta[0].url)}
        style={{ textDecoration: "none" }}
      >
        <Box
          id={`riveAnimationCard${i}`}
          key={i}
          sx={{
            borderRadius: "8px",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            width: "100%",
            boxSizing: "border-box"
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <RiveAnimation
              src={getRivUrlByIndex(i)}
              parentElementStyle={{ height: 48, width: 48 }}
              triggerId={`riveAnimationCard${i}`}
              playMode="hoverById"
            />
            {isMobile && <img src={rightBtn.src} height="24" width="24" />}
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <ReddyTypography sx={{ color: "initial" }} variant="B1">
              {item.fields.title}
            </ReddyTypography>
          </Box>
        </Box>
      </Link>
    ));

  return (
    // 1) Let the carousel shrink inside the flex row
    <MotionBox
      ref={ref}
      {...fadeInUp(inView)}
      sx={{
        display: 'flex',
        flexDirection: isMobile ? "column" : 'row',
        gap: '40px',
        alignItems: "stretch",
        paddingLeft: { xs: "16px", lg: '40px' },
        paddingRight: { xs: "16px", lg: '40px' },
        my: isMobile ? "95px" : "150px",
        height: !isMobile ? "280px" : "auto",
        maxWidth: "100%",
        marginInline: "auto",
      }}
      className="patientNeedWrapper"
    >
      {/* Fix the left column width so it doesn't push the carousel */}
      <Box sx={{ flex: isMobile ? "1" : '0 0 1', maxWidth: '300px', minWidth: 0 }}>
        <ReddyTypography variant="H2">{headline}</ReddyTypography>
      </Box>

      {/* Critical: minWidth: 0 so Swiper can shrink inside flex */}
      <Box
        sx={{
          flex: '1 1 auto',
          minWidth: 0,                 // <-- key
          width: '100%',
          boxSizing: 'border-box',
          height: { xs: "184px", lg: "266px" }
        }}
      >
        <ReddyCarousel
          slides={renderSlides()}
          navigation={false}
          prevRef={prevRef as React.RefObject<HTMLButtonElement>}
          nextRef={nextRef as React.RefObject<HTMLButtonElement>}
          loop={false}
          spaceBetween={10}
          slidesPerView={isMobile ? 1.2 : 4} // 1.2 avoids edge-cut on mobile; 4 on desktop
          showPagination={isMobile}
        />
      </Box>
    </MotionBox>
  );
};


export default PatientNeeds;


