"use client"

import { Typography, Box } from "@mui/material"
import InfoBannerBox from "@/components/common/ui/InfoBannerBox";
import { useIsMobile } from "@/lib/hooks/useMobile";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { transition } from "@/lib/constants/animation";

export type CancerEffortsSection = {
    headline: string;
    subtitle: string;
    author_info: string;
    description: string;
    eyebrow: string;
    background_video?: string;
    video?: string;
};

const MotionTitle = motion(Typography);
const MotionBox = motion(Box);

export default function OurEfforts({ headline, subtitle, eyebrow, description, author_info, background_video, video }: CancerEffortsSection) {

    const { ref: titleRef, inView: titleinView } = useInViewOnce(0.1);
    const { ref, inView } = useInViewOnce(0.1);
    const isMobile = useIsMobile(575);

    return (
        <Box className="our-efforts-section cancer" >

            <MotionTitle
                ref={titleRef}
                initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                animate={titleinView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                transition={transition}
                className="title"
                variant="h2"
            >
                <div dangerouslySetInnerHTML={{ __html: headline }} />
                {subtitle && <Typography className={`para-5 text-gray`} mt={2} dangerouslySetInnerHTML={{ __html: subtitle }} />}
            </MotionTitle>

            <MotionBox
                ref={ref}
                initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                animate={inView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                transition={transition}
            >
                <InfoBannerBox
                    title={eyebrow}
                    subTitle={description}
                    desc={author_info}
                    imageSrc={video as string}
                    background_video={background_video as string}
                    variant="v1"
                    rounded={!isMobile}
                />
            </MotionBox>
        </Box>
    )
}