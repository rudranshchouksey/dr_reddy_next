/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
'use client'

import { Box, useMediaQuery, useTheme } from "@mui/material";
import React, { useState } from "react";
import ReddyTypography from "@/components/common/ReddyTypography";
import ImageCard from "@/components/common/cards/ImageCard"
import ReddyAccordion from "@/components/common/accordion";
import arrow from "@/assets/images/Right Arrow.png"
import Button from "@/components/common/Button/Button";
import angleBtn from "@/assets/images/right-angle-arrow.svg"
import Link from "next/link";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";

export type LatestNewsProps = {
  resources: {
    fields: {
      cta: {
        url: string,
        title: string
      }[],
      image: string,
      title: string
    }
  }[]
}

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const LatestNews = ({ resources }: LatestNewsProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const [expanded, setExpanded] = useState<number | false>(false);
  const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
  const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

  return (
    <Box sx={{ my: isSmallScreen? "120px" : "170px", maxWidth: "1920px", mx: "auto", paddingX: isSmallScreen ? "16px" : "40px" }}>
      <MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)}>
        {isSmallScreen ? (
          <Link style={{
            color: "var(--brand-100)",
            textDecoration: "none",
          }} href="#"><ReddyTypography variant="H2" sx={{
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}>Latest New <img src={angleBtn.src} width="24" height="24" /></ReddyTypography></Link>
        ) : (
          <ReddyTypography variant="H2" sx={{ marginBottom: "32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            Latest News
            <Button variant="link_cta" href="#">View All</Button>
          </ReddyTypography>
        )}
      </MotionTitleBox>
      <MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)}>
        {isSmallScreen ? (
          resources.map((item, index) => {
            return (
              <ReddyAccordion direction="up" expandIcon={arrow.src} title={item.fields.title} index={index} key={index} expanded={expanded === index}
                onChange={() => setExpanded(expanded === index ? false : index)} >
                <ImageCard
                  imageSrc={item.fields.image}
                  key={index}
                />
              </ReddyAccordion>
            );
          })
        ) : (
          <Box sx={{ display: "flex", gap: "32px", flexDirection: isSmallScreen ? "column" : "row" }}>
            {resources.map((item, i) => {
              return (
                <ImageCard
                  imageSrc={item.fields.image}
                  title={item.fields.title}
                  btnUrl={item.fields.cta?.[0].url}
                  btnText={item.fields.cta?.[0].title}
                  key={i}
                />
              );
            })}
          </Box>
        )}
      </MotionDescBox>
    </Box>
  )
}

export default LatestNews;
