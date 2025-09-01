'use client';

import React from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";

export type OfferRangeProps = {
  title: string,
  labels: {
    title: string
  }[],
  image: string
}

function highlightText(text: string, target: string, color: string): string {
  const highlightedText = text.replace(target, `<span style="color: ${color};">${target}</span>`);
  return highlightedText;
}

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const OfferRange = ({ title, labels, image }: OfferRangeProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const resultText = highlightText(title, "9 therapeutic areas", "#5225B5");
  const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);

  return (
    <Box sx={{ maxWidth: "1920px", mx: "auto", paddingInline: isSmallScreen ? "16px" : "40px", mb: isSmallScreen ? "95px" : "150px" }} className="therapeutic-gradient">
      <Box ref={titleBoxRef} sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: isSmallScreen ? "center" : "space-between",
        flexDirection: isSmallScreen ? "column-reverse" : "row",
        gap: isSmallScreen ? '40px' : "0"
      }}>
        <MotionTitleBox {...fadeInUp(titleBoxInView)} sx={{ width: isSmallScreen ? '100%' : "60%", }}>
          <ReddyTypography sx={{ textAlign: isSmallScreen ? "center" : "left" }} variant="H2">{resultText}</ReddyTypography>
          <Box width="90%">
            <ul style={{
              display: "grid",
              gridTemplateColumns: isSmallScreen ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
              marginTop: "40px",
              paddingLeft: "20px",
              rowGap: "16px"
            }}>
              {
                labels.map((item, key) => (
                  <li className="customMarker" key={key}><ReddyTypography color="#6a6a6a" variant="B3">{item.title}</ReddyTypography></li>
                ))
              }
            </ul>
          </Box>
        </MotionTitleBox>
        <MotionDescBox {...fadeInUp(titleBoxInView)} sx={{ width: isSmallScreen ? '100%' : "40%", textAlign: "center" }}>
          <img src={image} alt={title} width={isSmallScreen ? 256 : "auto"} />
        </MotionDescBox>
      </Box>
    </Box>
  )
}

export default OfferRange;