'use client';

import React from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";

export type InnovationProps = {
  headline: string;
  description: string;
  image: string;
};

function highlightText(text: string, target: string, color: string): string {
  const safeTarget = target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.replace(
    new RegExp(safeTarget),
    `<span style="color: ${color};">${target}</span>`
  );
}

const InnovationSection = ({ headline, description, image }: InnovationProps) => {
  const resultText = highlightText(
    headline,
    "patient care and innovation",
    "#5225B5"
  );

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const { ref: inViewRef, inView: titleBoxInView } = useInViewOnce(0.05);

  return (
    <Box
      ref={inViewRef}
      {...fadeInUp(titleBoxInView)}
      sx={{
        maxWidth: "1920px",
        mx: "auto",
        mt: isSmallScreen ? "0px" : "150px",
        mb: isSmallScreen ? "95px" : "150px",
        position: "relative",
        overflow: "hidden",
        height: "1160px",
      }}
    >
      {/* Static Background (no parallax) */}
      <Box
        sx={{
          backgroundImage: `url(${image})`,
          backgroundSize: isSmallScreen ? "cover" : "contain",
          backgroundPositionX: isSmallScreen ? "right" : "center",
          backgroundRepeat: "no-repeat",
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
      />

      {/* Foreground Content */}
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            background:
              "linear-gradient(177deg,rgba(255, 255, 255, 0) 10%, rgba(255, 255, 255, 1) 30%, rgba(255, 255, 255, 1) 50%, rgba(255, 255, 255, 1) 70%, rgba(255, 255, 255, 0) 90%)",
            width: "100%",
            height: "734px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: isSmallScreen ? "16px" : "120px",
          }}
        >
          <Box
            sx={{
              width: isSmallScreen ? "100%" : "70%",
              textAlign: "center",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
            }}
          >
            <ReddyTypography
              variant="H2"
              color="#3F3F3F"
              sx={{ fontWeight: "450", mb: isSmallScreen ? "16px" : "32px" }}
            >
              <span dangerouslySetInnerHTML={{ __html: resultText }} />
            </ReddyTypography>

            <ReddyTypography variant="B2" color="#6A6A6A">
              {description}
            </ReddyTypography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default InnovationSection;