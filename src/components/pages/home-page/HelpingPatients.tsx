"use client"

import { Typography, Box, Grid } from "@mui/material"
import HelpingCard from "@/components/common/ui/HelpingCard";
import Button from "@/components/common/Button/Button";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { transition } from "@/lib/constants/animation";
import { removeInternalPrefix } from "@/utils/normalizeUrls";

type CTA = {
    url: string;
    title: string;
};

type IconInfoItem = {
    type: "icon_info_item";
    fields: {
        cta: CTA[];
        description: string;
        icon: string;
        title: string;
    };
};

export type PatientSupportSection = {
    headline: string;
    subtitle: string;
    items: IconInfoItem[];
    cta?: CTA[];
};

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

export default function HelpingPatients({ headline, subtitle, items, cta }: PatientSupportSection) {
    const { ref: titleRef, inView: titleinView } = useInViewOnce(0.1);
    const { ref, inView } = useInViewOnce(0.1);

    return (
        <Box className="helping-wrp">
            <MotionTitleBox
                ref={titleRef}
                initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                animate={titleinView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                transition={transition}
                className="global-tab tabs-mobile-spacing"
                sx={{ display: "flex", alignItems: "start", justifyContent: "space-between" }} mb={{ xs: 5, lg: 8 }}

            >
                <Typography className="h2" variant="h2">
                    <div dangerouslySetInnerHTML={{ __html: headline }} />
                    {subtitle && <Typography className={`para-5 text-gray`} mt={2} dangerouslySetInnerHTML={{ __html: subtitle }} />}
                </Typography>
                <Button
                    variant="primary_button"
                    hideOnMobile={true}
                    href={removeInternalPrefix(cta?.[0]?.url ?? "")}
                >
                    {cta?.[0]?.title}
                </Button>
            </MotionTitleBox>
            <MotionDescBox
                ref={ref}
                initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                animate={inView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                transition={transition}
                className="helping-section"
            >
                <Grid container spacing={{ xs: 1.5, lg: 4 }} className='helping-section-row'>
                    {items.map((ele, index) => (
                        <Grid key={index} size={{ xs: 4, sm: 4, md: 4, lg: 4 }}>
                            <HelpingCard
                                image={ele.fields.icon}
                                title={ele.fields.title}
                                description={ele.fields.description}
                                link={removeInternalPrefix(ele.fields?.cta?.[0]?.url)}
                            />
                        </Grid>
                    ))}
                </Grid>
            </MotionDescBox>
            <Box className="helping-show-all-btn">
                <Button variant="primary_button" showOnMobile={true} href={removeInternalPrefix(cta?.[0]?.url ?? "")}>{cta?.[0]?.title}</Button>
            </Box>
        </Box>
    )
}