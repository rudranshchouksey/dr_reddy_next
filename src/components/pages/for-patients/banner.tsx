/* eslint-disable @next/next/no-img-element */
'use client';

import React from "react";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";

export type BannerProps = {
  title: string,
  subtitle: string,
  banner_image: string
}

const MotioncBox = motion(Box);

const PatientBanner = ({ title, subtitle, banner_image }: BannerProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { ref, inView } = useInViewOnce(0.1);  

  return (
    <Box sx={{ maxWidth: "1920px", mx: "auto", pb: 0, mb: isSmallScreen? "95px" : "150px", }} className="top-banner-section-style">
      <Box sx={{ paddingInline: isSmallScreen ? "16px" : "40px", }}>
        <ReddyTypography variant="H1" color="#3f3f3f">{title}</ReddyTypography>
        <ReddyTypography variant="B3" color="var(--neutral-200)">{subtitle}</ReddyTypography>
      </Box>
      <MotioncBox ref={ref} {...fadeInUp(inView)} sx={{ paddingInline: isSmallScreen ? "0" : "40px", mt: "40px" }}>
        <img src={banner_image} alt={title} width="100%" height={isSmallScreen ? 240 : 480} style={{ borderRadius: isSmallScreen ? "0" : "12px", objectFit: "cover" }} />
      </MotioncBox>
    </Box>
  )
}

export default PatientBanner;