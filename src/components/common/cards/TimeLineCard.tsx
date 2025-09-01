/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import '@/assets/styles/cards.scss'
import ReddyTypography from "../ReddyTypography";

type TimeLineCardProps = {
  description: string;
  className?: string;
  image_url: string;
  title: string
};

const TimeLineCard: React.FC<TimeLineCardProps> = ({
  image_url,
  description,
  title
}) => {

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{
      width: isSmallScreen ? "434px" : "328px"
    }}>
        <ReddyTypography variant="B3" sx={{ marginBottom: "12px" }}>{description}</ReddyTypography>
        <img src={image_url} alt={title} height={isSmallScreen ? "200" : "264"} width="100%" />
    </Box>
  );
};

export default TimeLineCard;
