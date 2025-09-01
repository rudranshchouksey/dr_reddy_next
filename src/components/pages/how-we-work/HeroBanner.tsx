"use client";

/* eslint-disable @next/next/no-img-element */
import ReddyTypography from "@/components/common/ReddyTypography";
import { fadeInUp } from "@/lib/constants/animation";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { useIsMobile } from "@/lib/hooks/useMobile";
import { Box } from "@mui/material";
import { motion } from "framer-motion";

export type HeroBannerProps = {
    banner_image: string;
    sub_headline: string;
    headline?: string;
    title?: string;
    sub_title?: string;
    hasTopSpacing?: boolean;
};

const MotionBox = motion(Box);

const HeroBanner = ({ title, headline, sub_headline, sub_title, banner_image, hasTopSpacing = true }: HeroBannerProps) => {

    const { ref, inView } = useInViewOnce(0.1);
    const isMobile = useIsMobile();

    return (
        <MotionBox ref={ref} {...fadeInUp(inView)} sx={{ display: "flex", mt: "10px", gap: "21px", pb: 0, flexDirection: { sm: "column", md: "row" } }} className="top-banner-section-style">
            <Box sx={{ flex: 1 }} >
                {title && (
                    <ReddyTypography color="var(--neutral-200)" variant="Tg" sx={{
                        px: { xs: "16px", md: "40px" },
                        display: "inline-block"
                    }}>
                        {title}
                    </ReddyTypography>
                )}
                {headline && (
                    <ReddyTypography sx={{ width: { xs: "360px", md: "100%" }, px: { xs: "16px", md: "40px" } }} variant="H1">
                        {headline}
                    </ReddyTypography>
                )}
                {sub_title && (<>
                    {isMobile ? (
                        <ReddyTypography sx={{ width: { xs: "360px", md: "100%" }, px: { xs: "16px", md: "40px" } }} variant="B2" color="#6A6A6A">
                            {sub_title}
                        </ReddyTypography>
                    ) : (
                        <ReddyTypography sx={{ width: { xs: "360px", md: "100%" }, px: { xs: "16px", md: "40px" } }} variant="B3" color="#6A6A6A">
                            {sub_title}
                        </ReddyTypography>
                    )}
                </>)}
                <Box sx={{ display: { xs: "block", md: "none" }, maxHeight: { xs: "240px", lg: "unset" }, mt: hasTopSpacing ? { xs: "60px", md: "0px" } : {} }}>
                    <img style={{ maxWidth: "100%", height: "auto", ...(isMobile ? { height: "100%", objectFit: "cover", width: "100%", maxHeight: "240px" } : {}) }} src={banner_image} alt="banner" />
                </Box>
                <ReddyTypography color="var(--neutral-100)" sx={{ mt: "60px", px: { xs: "16px", md: "40px" }, opacity: "90%" }} variant="B2">
                    {sub_headline}
                </ReddyTypography>
            </Box>
            <Box
                sx={{
                    display: { xs: "none", md: "block" }, flex: 0.9,
                    background: `linear-gradient(90deg, #FFF 0%, rgba(255, 255, 255, 0.00) 47.74%), url(${banner_image}) lightgray 50% / cover no-repeat`,
                    height: "460px",
                    width: "100%",
                }}
            />
        </MotionBox>
    );
};

export default HeroBanner;
