"use client";
import ReddyTypography from "@/components/common/ReddyTypography";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import '../../../../assets/styles/how-we-work.scss'

import React from "react";
import MediaPlayer from "@/components/common/VideoPlayer";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";

export type OurBuisnessBannerProps = {
    headline: string;
    sub_headline?: string;
    video: string;
};

const MotionBox = motion(Box);

const OurBuisnessBanner = ({ headline, sub_headline, video }: OurBuisnessBannerProps) => {
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
    const { ref, inView } = useInViewOnce(0.1);

    return (<>
        <Box className="our-buisnesses-banner top-banner-section-style" style={{ maxWidth: "1920px", marginInline: "auto", paddingBottom: 0 }}>
            {/* <Box mt={8} /> */}
            <Box sx={{
                paddingInline: isSmallScreen ? "16px" : "40px",
                marginBottom: isSmallScreen ? "40px" : "64px"
            }}>
                <ReddyTypography color="var(--neutral-100)" sx={{ letterSpacing: "-0.28px" }} variant="H1">{headline}</ReddyTypography>
                <Box sx={{ height: "8px" }} />
                <ReddyTypography color="var(--neutral-200)" sx={{ letterSpacing: "-0.038px" }} variant="B3">{sub_headline}</ReddyTypography>
            </Box>
            <MotionBox ref={ref} {...fadeInUp(inView)} className="video-wrp no-cursor" sx={{ borderRadius: isSmallScreen ? "0" : "8px", height: isSmallScreen ? "240px" : "560px", paddingInline: isSmallScreen ? "0" : "40px" }}>
                <MediaPlayer src={video} />
            </MotionBox>
        </Box>
    </>);
};

export default OurBuisnessBanner;
