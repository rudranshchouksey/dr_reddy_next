'use client';

import React from "react";
import { Box, Grid, Typography, Link, useTheme, useMediaQuery } from "@mui/material";
import { useIsMobile } from "@/lib/hooks/useMobile";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { transition } from "@/lib/constants/animation";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import Desktop_Logo from "@/assets/images/Logo/desktop_logo.png";
import Image from "next/image"
import Button from "@/components/common/Button/Button";
import ReddyTypography from "@/components/common/ReddyTypography";

export type ShareholderServicesSectionProps = {
  headline: string,
  cta: {
    url: string,
    title: string
  },
  data_card: {
    description: string,
    data: {
      title: string,
      data: string,
      url: string
    }[],
  }
  link_cards: {
    link: string,
    title: string
  }[]
}

const MotionBox = motion(Box);

const MotionTitleBox = motion(Box);

const ShareholderServicesSection = ({ headline, cta, data_card, link_cards }: ShareholderServicesSectionProps) => {

  const { ref: ref2, inView: inView2 } = useInViewOnce(0.1);
  const { ref: titleRef2, inView: titleinView2 } = useInViewOnce(0.1);


  const isMobile = useIsMobile();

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
        marginTop: isMobile? "120px" : "160px" 
      }}>
      <Box className="therapy-section" sx={{ padding: "0px"}}>

        <MotionTitleBox
          ref={titleRef2}
          initial={{ opacity: 0, y: 113, visibility: "hidden" }}
          animate={titleinView2 ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
          transition={transition}
          className='slider-section-title'
        >
          <Typography className="title" variant="h2">
            {headline}
          </Typography>
          <Button variant="primary_button" href={cta.url} hideOnMobile={true}>{cta.title}</Button>
        </MotionTitleBox>

        <MotionBox
          ref={ref2}
          initial={{ opacity: 0, y: 113, visibility: "hidden" }}
          animate={inView2 ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
          transition={transition}
          className="therapy-wrp"
        >
          <Box sx={{ display: "flex", flexDirection: isMobile ? "column" : "row" }}>
            <Box sx={{ padding: isMobile? "16px" : "40px 24px", background: "#F5F5F5", display: "flex", flexDirection: "column", flex: "1", borderRadius: "8px" }}>

              <Box sx={{ background: "#F5F5F5", display: "flex", flexDirection: "column", marginBottom: "36px" }}>
                <Image src={Desktop_Logo} alt="My photo" width={182} style={{ marginBottom: "16px" }} />
                <ReddyTypography variant="Tg">
                  {data_card.description}
                </ReddyTypography>
              </Box>

              <Box sx={{ display: "flex", flexDirection: isMobile ? "column" : "row" }} gap={isMobile? 1 : 4}>
                {
                  data_card.data.map((item, key) => (
                    <Box sx={{ padding: "16px", backgroundColor: "#EAEAEA", borderRadius: "8px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", flex: "1" }} key={key}>
                      <Button openInNewTab={true} variant="link_cta" href={item.url} key={key} style={{ display: "flex", justifyContent: "space-between" }}>
                        <ReddyTypography sx={{ display: "flex", alignItems: "start", justifyContent: "space-between", paddingRight: "24px" }} variant="B2" fontWeight={700}>{item.title}</ReddyTypography>
                      </Button>

                      <ReddyTypography variant="Tg">
                        {item.data}
                      </ReddyTypography>
                    </Box>
                  ))
                }
              </Box>

            </Box>

            <Box sx={{ flex: "1", paddingLeft: isMobile? "0px" : "32px", marginTop: isMobile? "16px" : "0" }}>
              <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} flex={1}>
                {
                  link_cards.map((item, key) => (
                    <Box className="therapy-list" key={key}>
                      <Link href={item.link}>
                        <Box className={`therapy-item`} sx={{ display: "flex", gap: "12px", alignItems: "center" }}>
                          <Typography variant="h6" style={{ marginBottom: "0px" }}>{item.title} </Typography><KeyboardArrowRightIcon sx={{ fill: "#5225b5", width: "32px", height: "32px" }} />
                        </Box>
                      </Link>
                    </Box>
                  ))
                }
              </Grid>
            </Box>

          </Box>
        </MotionBox>
      </Box>
    </Box>
  )
}

export default ShareholderServicesSection;