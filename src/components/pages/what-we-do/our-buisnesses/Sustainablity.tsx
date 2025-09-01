'use client'

import Button from "@/components/common/Button/Button";
import ReddyTypography from "@/components/common/ReddyTypography";
import { fadeInUp } from "@/lib/constants/animation";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import { removeBrTags } from "@/utils/paraFuncts";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";

export type SustainabilityProps = {
  headline: string,
  cta: {
    url: string,
    title: string
  }[],
  image: string
}

const MotionBox = motion(Box);

const Subtainablity = ({ headline, image, cta }: SustainabilityProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const { ref, inView } = useInViewOnce(0.1);

  return (
    <MotionBox ref={ref} {...fadeInUp(inView)} sx={{ maxWidth: "100%", mx: "auto", my: isSmallScreen ? "95px" : "150px", paddingX: isSmallScreen ? "0" : "40px", height: isSmallScreen ? "320px" : "520px" }}>
      <Box sx={{
        backgroundImage: `url(${image})`,
        width: "100%",
        height: "100%",
        backgroundPosition: "center",
        backgroundSize: "cover",
        borderRadius: isSmallScreen ? "0" : "8px",

      }}>
        <Box sx={{
          background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 52.19%, rgba(0, 0, 0, 0.29871) 61.45%, #000000 89.22%)",
          width: "100%",
          height: "100%",
          color: "#ffff",
          position: "relative",
          borderRadius: isSmallScreen ? "0" : "8px",
        }}>
          <Box sx={{
            width: isSmallScreen ? "100%" : "60%",
            left: "50%",
            transform: "translateX(-50%)",
            paddingInline: "16px",
            position: "absolute",
            bottom: isSmallScreen ? "24px" : "32px"
          }}>
            <ReddyTypography sx={{ textAlign: "center", marginBottom: "22px" }} variant="H2">{isSmallScreen ? removeBrTags(headline) : headline}</ReddyTypography>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              {
                cta.map((item, key) => (
                  <Button key={key} variant="link_cta_bright_purple" href={removeInternalPrefix(item.url)}>{item.title}</Button>
                ))
              }
            </Box>
          </Box>
        </Box>
      </Box>
    </MotionBox>
  )
}

export default Subtainablity;