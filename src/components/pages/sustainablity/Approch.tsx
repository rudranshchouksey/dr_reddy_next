/* eslint-disable @next/next/no-img-element */
'use client';

import React from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import Paragraph from "@/components/common/paragraph";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";

export type ApprochProps = {
  headline: string,
  image: string,
  content_body: string,
}

const MotionBox = motion(Box);

const ApprochSection = ({ headline, image, content_body }: ApprochProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { ref, inView } = useInViewOnce(0.1);

  return (
    <MotionBox
      ref={ref}
      {...fadeInUp(inView)}
      sx={{
        width: "100%",
        paddingInline: isMobile ? "0" : "40px",
        my: isMobile? "95px" : "150px",
      }}>
      <ReddyTypography sx={{ marginBottom: isMobile ? "40px" : "64px", paddingInline: isMobile ? "16px" : "0" }} color="var(--neutral-100)" variant="H2" >{headline}</ReddyTypography>
      <Box sx={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        gap: isMobile ? "32px" : "40px"
      }}>
        <img src={image} alt={headline} style={{ borderRadius: isMobile ? "0" : "8px", width: "100%", objectFit: "contain", objectPosition: "top center" }} />
        <Box sx={{
          paddingInline: isMobile ? "16px" : "0"
        }}>
          <Paragraph description={content_body} bottom_space={false} />
        </Box>
      </Box>
    </MotionBox>
  )
}

export default ApprochSection;