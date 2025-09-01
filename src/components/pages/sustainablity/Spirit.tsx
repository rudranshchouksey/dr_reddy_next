/* eslint-disable @next/next/no-img-element */
'use client'

import React from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import Paragraph from "@/components/common/paragraph";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";

export type SpiritProps = {
  headline: string,
  image: string,
  description: string
}

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const SpiritSection = ({ headline, image, description }: SpiritProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
  const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

  return (
    <Box sx={{ my: isMobile? "95px" : "150px" }}>
      <MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)}>
        <ReddyTypography sx={{ mb: isMobile ? "40px" : "64px", px: isMobile ? "16px" : "40px" }} color="var(--neutral-100)" variant="H2" >{headline}</ReddyTypography>
      </MotionTitleBox>

      <MotionDescBox
        ref={descBoxRef}
        {...fadeInUp(descBoxInView)}
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          gap: isMobile ? "32px" : "40px"
        }}
      >
        <Box sx={{ paddingLeft: isMobile ? "0" : "40px", width: isMobile ? "100%" : "50%", flex: "1", }}>
          <img src={image} alt={headline} style={{
            borderRadius: isMobile ? "0" : "8px",
            width: "100%",
            height: "100%"
          }} />
        </Box>
        <Box sx={{
          flex: '1',
          paddingRight: isMobile ? "16px" : "40px",
          paddingLeft: isMobile ? "16px" : "0",
        }}>
          <Paragraph description={description} bottom_space={false} />
        </Box>
      </MotionDescBox>
    </Box >
  )
}

export default SpiritSection;