"use client";
import BaseBanner from "@/components/common/BaseBanner";
import ReddyTypography from "@/components/common/ReddyTypography";
import {
    Box,
    useTheme,
    useMediaQuery,
} from "@mui/material";
import '../../../../assets/styles/how-we-work.scss'

import React from "react";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";

export type BannerProps = {
    headline: string;
    sub_headline: string;
    banner_image: string;
};

const MotionBox = motion(BaseBanner);

const Banner = ({ headline, sub_headline, banner_image }: BannerProps) => {
    const { ref, inView } = useInViewOnce(0.1);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    return (
        <Box className="main-wrp" sx={{ px: isMobile? 0:4 }}>
            <Box className="how-we-work-banner top-banner-section-style" sx={{ pb: 0}}>
                <ReddyTypography sx={{ letterSpacing: "-0.28px", px: isMobile? 2:0 }} variant="H1" color="#3f3f3f">
                    {headline}
                </ReddyTypography>
                <Box sx={{ height: "8px" }} />
                <ReddyTypography sx={{ letterSpacing: "-0.038px" }} variant="B3">
                    {sub_headline}
                </ReddyTypography>
                <MotionBox
                    imgStyle={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center right" }}
                    sx={{ width: "100%", height: isMobile? "240px" : "560px", mt: 6 }}
                    imageSrc={banner_image}
                    altText=""
                    ref={ref}
                    {...fadeInUp(inView)}
                />
            </Box>
        </Box>);
};

export default Banner;
