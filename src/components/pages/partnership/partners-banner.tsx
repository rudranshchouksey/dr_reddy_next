"use client";

import React from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import Callouts from '@/components/common/Headers/Callouts';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

export type PartnersBannerProps = {
    title: string;
    description: string;
    button_text: string;
    button_link: string;
};

const AnimatedBannerContainer = motion(Box);

const PartnersBanner: React.FC<PartnersBannerProps> = ({ title, description, button_text, button_link }) => {

    const { ref: bannerRef, inView: isBannerInView } = useInViewOnce(0.1);
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));

    return (
        <AnimatedBannerContainer ref={bannerRef} {...fadeInUp(isBannerInView)} className="main-wrp" sx={{ px: isSmallScreen ? 0 : "intial" }}>
            <Box className="partnership-page-spacing">
                <Callouts
                    variant="desktop_callout_grey"
                    title={title}
                    subTitle={description}
                    buttonLink={button_link}
                    buttonText={button_text}
                />
            </Box>
        </AnimatedBannerContainer>
    );
}

export default PartnersBanner;