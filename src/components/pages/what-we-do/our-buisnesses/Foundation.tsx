'use client';

import Button from "@/components/common/Button/Button";
import ReddyTypography from "@/components/common/ReddyTypography";
import { fadeInUp } from "@/lib/constants/animation";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";

export type FoundationProps = {
  headline: string,
  description: string,
  cta: {
    url: string,
    title: string
  }[]
}

const MotionBox = motion(Box);

const Foundation = ({ headline, description, cta }: FoundationProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const { ref, inView } = useInViewOnce(0.1);
  
  return (
    <MotionBox ref={ref} {...fadeInUp(inView)}
      sx={{
        paddingInline: isSmallScreen ? "0" : "40px",
        my: isSmallScreen? "95px" : "150px",
        maxWidth: "1920px",
        mx: "auto"
      }}>
      <Box sx={{
        backgroundColor: "var(--surface-500)",
        borderRadius: isSmallScreen ? "0" : "8px",
      }}>
        <Box sx={{
          padding: isSmallScreen ? "40px 16px" : "36px 40px",
          display: "flex",
          alignItems: "center",
          flexDirection: isSmallScreen ? "column" : "row"
        }}>
          <ReddyTypography sx={{ width: isSmallScreen ? "100%" : "50%", marginBottom: isSmallScreen ? "32px" : "0", textAlign: isSmallScreen ? "center" : "left" }} variant="H3">{headline}</ReddyTypography>
          <Box sx={{
            width: isSmallScreen ? "100%" : "50%",
            display: "flex",
            flexDirection: "column",
            alignItems: isSmallScreen ? "center" : "left"
          }}>
            <ReddyTypography variant="B3" sx={{ textAlign: isSmallScreen ? "center" : "left" }} color="var(--neutral-200)">{description}</ReddyTypography>
            {
              cta.map((item, key) => (
                <Button sx={{
                  marginTop: "24px",
                  width: "fit-content"
                }} variant="link_cta" href={removeInternalPrefix(item.url)} key={key}>{item.title}</Button>
              ))
            }
          </Box>
        </Box>
      </Box>
    </MotionBox>
  )
}

export default Foundation;