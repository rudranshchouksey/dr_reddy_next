"use client";

import { Typography, Box, Grid } from "@mui/material";
import MedicinesCard from "@/components/common/ui/MedicinesCards";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { motion } from "framer-motion";
import { transition } from "@/lib/constants/animation";
import { removeInternalPrefix } from "@/utils/normalizeUrls";

const MotionTitle = motion(Typography);
const MotionBox = motion(Box);

type CTA = {
    url: string;
    title: string;
};

type InnovationSubSectionFields = {
    cta: CTA[];
    eyebrow: string;
    sub_section_image: string;
    title: string;
};

export interface AboutUsProps {
    headline: string;
    subtitle: string;
    sub_sections: {
        type: "innovation_sub_sections";
        fields: InnovationSubSectionFields;
    }[];
};

export default function AboutUs({ headline, subtitle, sub_sections }: AboutUsProps) {
    const { ref: titleRef, inView: titleinView } = useInViewOnce(0.1);
    const { ref, inView } = useInViewOnce(0.1);

    return (
        <div className="main-wrp">
            <Box className={`accelerating-section`}>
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
                    className="affordable-section"
                >
                    <Grid container spacing={{ xs: 0, sm: 2, md: 2, lg: 2 }}>
                        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                            <MedicinesCard
                                imgPosition={"top"}
                                imgUrl={sub_sections?.[0]?.fields.sub_section_image}
                                title={sub_sections?.[0]?.fields.title}
                                subTitle={sub_sections?.[0]?.fields.eyebrow}
                                btnText={sub_sections?.[0]?.fields.cta?.[0].title}
                                link={removeInternalPrefix(sub_sections?.[0]?.fields.cta?.[0].url)}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                            <Box className="affordable-right">
                                {sub_sections?.slice(1)?.map((sub, index) => (
                                    <MedicinesCard
                                        key={index}
                                        imgPosition={"left"}
                                        imgUrl={sub.fields.sub_section_image}
                                        title={sub.fields.title}
                                        subTitle={sub.fields.eyebrow}
                                        btnText={sub.fields.cta?.[0].title}
                                        link={removeInternalPrefix(sub.fields.cta?.[0].url)}
                                    />
                                ))}
                            </Box>
                        </Grid>
                    </Grid>
                </MotionBox>
            </Box>
        </div>
    );
}
