'use client';

import React from "react";
import { Box, Grid, Typography, Link, useTheme, useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { transition } from "@/lib/constants/animation";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import Button from "@/components/common/Button/Button";
import ReddyTypography from "@/components/common/ReddyTypography";

export type TherapySectionProps = {
  headline: string,
  cta: {
    link: string,
    title: string
  },
  therapybox: {
    image: string,
    title: string,
    description: string,
    cta: {
      link: string,
      title: string
    }
  },
  link_cards: {
    cta: {
      url: string,
      title: string
    }
  }[]
}

const MotionBox = motion(Box);

const MotionTitleBox = motion(Box);

const TherapySection = ({ headline, cta, therapybox, link_cards }: TherapySectionProps) => {
  const { ref, inView } = useInViewOnce(0.1);
  const { ref: titleRef, inView: titleinView } = useInViewOnce(0.1);

  const theme = useTheme()
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'))

  return (
    <Box
      sx={{
        maxWidth: "1920px",
        mx: "auto",
        paddingInline: isSmallScreen
          ? "16px"
          : "40px",
        marginTop: isSmallScreen ? "120px" : "160px"
      }}>
      <Box className="therapy-section" sx={{ padding: "0px" }}>

        <MotionTitleBox
          ref={titleRef}
          initial={{ opacity: 0, y: 113, visibility: "hidden" }}
          animate={titleinView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
          transition={transition}
          className='slider-section-title'
        >
          <ReddyTypography variant="H2">
            {headline}
          </ReddyTypography>
          <Button variant="primary_button" href={cta.link} hideOnMobile={true}>{cta.title}</Button>
        </MotionTitleBox>

        <MotionBox
          ref={ref}
          initial={{ opacity: 0, y: 113, visibility: "hidden" }}
          animate={inView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
          transition={transition}
          className="therapy-wrp"
        >
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
              <Box className="therapy-img-section">
                <Box className="therapy-box-img">
                  <img
                    src={therapybox.image}
                    alt={therapybox.title}
                    height= {isSmallScreen ? "320px" : "520px"}
                  />
                </Box>
                <Box className="therapy-img-text">
                  <ReddyTypography variant="B1">{therapybox.title}</ReddyTypography>
                  {/* <Typography component="div" className="therapy-text-p" dangerouslySetInnerHTML={{ __html: therapybox.description }}></Typography> */}
                  <Button variant="link_cta_bright_purple" href={therapybox.cta.link} hideOnMobile={true}>{therapybox.cta.title}</Button>
                </Box>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
              {
                link_cards.map((item, key) => (
                  <Box className="therapy-list" key={key}>
                    <Link href={item.cta.url}>
                      <Box className={`therapy-item`} sx={{ display: "flex", gap: "12px", alignItems: "center" }}>
                        <Typography variant="h6" style={{ marginBottom: "0px" }}>{item.cta.title} </Typography><KeyboardArrowRightIcon sx={{ fill: "#5225b5", width: "32px", height: "32px" }} />
                      </Box>
                    </Link>
                  </Box>
                ))
              }
            </Grid>
          </Grid>
        </MotionBox>
      </Box>
    </Box>
  )
}

export default TherapySection;