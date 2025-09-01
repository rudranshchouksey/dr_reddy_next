"use client";

import React from "react";
import {
  Box,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import SummaryChart from "@/components/pages/shareholding-pattern/SummaryTabChart";

const ShareholdingPattern = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box
      sx={{
        maxWidth: "1920px",
        mx: "auto",
        paddingInline: isSmallScreen ? "16px" : "0",
        mb: "80px",
      }}
    >
     <SummaryChart /> 
    </Box>
  );
};

export default ShareholdingPattern;
