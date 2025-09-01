"use client"

import { Typography, Box } from "@mui/material"
import InfoBannerBox from "@/components/common/ui/InfoBannerBox";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { transition } from "@/lib/constants/animation";

export type LeaderPOVContent = {
    headline: string;
    headline_description: string;
    background_video?: string;
    video?: string;
    eyebrow: string;
    description: string;
    author_info: string;
};

const MotionTitle = motion(Box);
const MotionBox = motion(Box);

export default function CommitmentSection({ headline, headline_description, background_video, video, eyebrow, description, author_info }: LeaderPOVContent) {

    const { ref: titleRef, inView: titleinView } = useInViewOnce(0.1);
    const { ref, inView } = useInViewOnce(0.1);

    return (<>
        <div className="main-wrp show-only-in-desktop">
            <Box className='commitment-section'>
                <MotionTitle
                    ref={titleRef}
                    initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                    animate={titleinView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                    transition={transition}
                    // className="title"
                    display={"flex"}
                    flexDirection={"column"}
                    textAlign={"center"}
                    alignItems={"center"}
                >
                    <Typography variant="h2" className={`h2`} dangerouslySetInnerHTML={{ __html: headline }} />
                    <Typography className={`para-2 text-global`} mt={2} mb={{ xs: 0, lg: 8 }} fontSize={"18px"} maxWidth={"864px"} dangerouslySetInnerHTML={{ __html: headline_description }} />
                </MotionTitle>

                <InfoBannerBox
                    title={eyebrow}
                    subTitle={description}
                    desc={author_info}
                    imageSrc={video as string}
                    background_video={background_video as string}
                    variant="v1"
                />
            </Box>
        </div>

        <Box className='commitment-section show-only-in-mobile'>
            <Typography className="title" variant="h2" display={"flex"} flexDirection={"column"} alignItems={"center"}>
                <div dangerouslySetInnerHTML={{ __html: headline }} />
                <Typography component="div" className="para-1" mt={2} dangerouslySetInnerHTML={{ __html: headline_description }} />
            </Typography>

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
                    rounded={false}
                    background_video={background_video as string}
                    variant="v1"
                />
            </MotionBox>
        </Box>
    </>);
}