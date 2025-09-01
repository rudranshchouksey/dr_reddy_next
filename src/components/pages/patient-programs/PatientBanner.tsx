'use client';

import ReddyTypography from "@/components/common/ReddyTypography";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import React from "react";

export type bannerProps = {
  headline: string,
  sub_headline: string,
  title: string
}

const PatientBanner = ({ headline, sub_headline, title }: bannerProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'))
  return (
    <Box sx={{ maxWidth: "1920px", mx: "auto", px: isSmallScreen ? "16px" : "40px", pb: 0 }} className="top-banner-section-style">
      <ReddyTypography sx={{ mb: { xs: "4px", lg: "16px" } }} color="var(--neutral-200)" variant={isSmallScreen ? "B2" : "B3"}>{headline}</ReddyTypography>
      <ReddyTypography sx={{ mb: "8px" }} variant="H1">{title}</ReddyTypography>
      <ReddyTypography color="var(--neutral-200)" variant={isSmallScreen ? "B2" : "B3"}>{sub_headline}</ReddyTypography>
    </Box>
  )
}

export default PatientBanner;