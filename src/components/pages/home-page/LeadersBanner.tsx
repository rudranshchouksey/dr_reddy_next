"use client";

import { Box } from "@mui/material"
import InfoBannerBox from "@/components/common/ui/InfoBannerBox";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { transition } from "@/lib/constants/animation";

export type ContentBlock = {
    headline?: string;
    description: string;
    author_info?: string;
    background_video?: string;
    video?: string;
    rounded?: boolean;
};

const MotionBox = motion(Box);

export default function LeadersBanner({ headline, description, author_info, background_video, video, rounded }: ContentBlock) {

    const { ref, inView } = useInViewOnce(0.1);

    return (
        <MotionBox
            ref={ref}
            initial={{ opacity: 0, y: 113, visibility: "hidden" }}
            animate={inView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
            transition={transition}
            className="our-efforts-section full" sx={rounded ? { borderRadius: { xs: 0, lg: 2 }, overflow: { xs: "unset", lg: "hidden" } } : {}}
        >

            <InfoBannerBox
                title={headline as string}
                subTitle={description}
                desc={author_info}
                imageSrc={video as string}
                background_video={background_video as string}
                variant="v1"
                rounded={rounded ? !rounded : false}
            />
        </MotionBox>

    )
}