"use client";

import ImageFrameComponent from '@/components/common/ImageFrame/ImageFrameComponent';
import TopBanner from '@/components/common/TopBanner';
import { fadeInUp } from '@/lib/constants/animation';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import React, { Ref } from 'react'

export type OurJourneyHeroSectionProps = {
    headline: string;
    sub_headline: string;
    banner_image: string;
};
const MotionJoinOurMissionBannerBox = motion(Box);
const OurJourneyHeroSection: React.FC<OurJourneyHeroSectionProps> = ({ headline, sub_headline, banner_image }) => {

    const { ref: boxRef, inView: boxInView } = useInViewOnce(0.1);

    return (<>
        <TopBanner
            title={headline}
            description={sub_headline}
        />

        <MotionJoinOurMissionBannerBox ref={boxRef as Ref<HTMLHeadingElement>} {...fadeInUp(boxInView)}>
            <ImageFrameComponent
                parentClass='global-tab our-journey-img'
                imageUrl={banner_image}
            />
        </MotionJoinOurMissionBannerBox>
    </>);
};

export default OurJourneyHeroSection;