"use client";

import PageHeader from "@/components/common/Headers/PageHeader";
import { fadeInUp } from "@/lib/constants/animation";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { Box } from "@mui/material";
import { motion } from "framer-motion";

export type GenericsHeroSectionProps = {
    sub_headline: string;
    title: string;
};

const MotionBox = motion(Box);

const GenericsHeroSection = ({ title, sub_headline }: GenericsHeroSectionProps) => {

    const { ref, inView } = useInViewOnce(0.1);
    
    return (
        <MotionBox className="top-banner-section-style" ref={ref} {...fadeInUp(inView)}>
            <PageHeader
                header_type="desktop_main_left_aligned"
                containerClass="main-wrp no-padding"
                title={sub_headline}
                heroHeading={title}
            />
        </MotionBox>
    );
};

export default GenericsHeroSection;
