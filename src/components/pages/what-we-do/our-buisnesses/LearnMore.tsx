'use client'

import Button from "@/components/common/Button/Button";
import ReddyTypography from "@/components/common/ReddyTypography";
import { fadeInUp } from "@/lib/constants/animation";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";

export type LearnMoreProps = {
  headline: string,
  lm_items: {
    fields: {
      title: string,
      description: string,
      cta: {
        title: string,
        url: string
      }[]
    }
  }[]
}

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const LearnMore = ({ headline, lm_items }: LearnMoreProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
  const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

  return (
    <Box sx={{ my: isSmallScreen ? "95px" : "150px", maxWidth: "1920px", mx: "auto", paddingX: isSmallScreen ? "16px" : "40px" }}>
      <MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)}>
        <ReddyTypography variant="H2" sx={{ marginBottom: "64px" }}>{headline}</ReddyTypography>
      </MotionTitleBox>
      <MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)} sx={{
        display: "flex",
        flexDirection: isSmallScreen ? "column" : "row",
        gap: isSmallScreen ? "16px" : "32px"
      }}>
        {lm_items.map((item, i) => (
          <Box sx={{
            borderRadius: "8px",
            padding: isSmallScreen ? "16px" : "24px",
            backgroundColor: "var(--surface-300)",
            width: isSmallScreen ? "100%" : "50%"
          }} key={i}>
            <ReddyTypography variant="H4" sx={{ marginBottom: "8px" }}>{item.fields.title}</ReddyTypography>
            {!isSmallScreen && (
              <ReddyTypography variant="B3" sx={{ marginBottom: "31px" }}>{item.fields.description}</ReddyTypography>
            )}
            {item.fields.cta.map((item, key) => (
              <Button
                key={key}
                sx={{ width: "fit-content" }}
                variant="link_cta"
                href={removeInternalPrefix(item.url)}
              >
                {item.title}
              </Button>
            ))}
          </Box>
        ))}
      </MotionDescBox>
    </Box>
  )
}

export default LearnMore;