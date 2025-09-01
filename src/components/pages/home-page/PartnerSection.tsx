"use client"

import { Typography, Box, Grid } from "@mui/material"
import CardComponent from "@/components/common/ui/Cards"
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { transition } from "@/lib/constants/animation";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import { useIsMobile } from "@/lib/hooks/useMobile";

type Partner = {
    type: "partner_items";
    fields: {
        cta: {
            url: string;
            title: string;
        }[];
        description: string;
        icon: string;
        title: string;
    };
};

export type PartnersData = {
    headline?: string;
    subtitle?: string;
    partners: Partner[];
};

const MotionTitle = motion(Typography);
const MotionBox = motion(Box);

export default function PartnerSection({ headline, subtitle, partners }: PartnersData) {

    const { ref: titleRef, inView: titleinView } = useInViewOnce(0.1);
    const { ref, inView } = useInViewOnce(0.1);
    const isMobile = useIsMobile();

    return (
        <Box className="partner-section">
            {headline && (
                <MotionTitle
                    ref={titleRef}
                    initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                    animate={titleinView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                    transition={transition}
                    className="title"
                    variant="h2"
                >
                    <div dangerouslySetInnerHTML={{ __html: headline as string }} />
                    {subtitle && <Typography className={`para-5 text-gray`} mt={2} dangerouslySetInnerHTML={{ __html: subtitle }} />}
                </MotionTitle>
            )}
            {!isMobile && (
                <MotionBox
                    ref={ref}
                    initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                    animate={inView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                    transition={transition}
                    className="partner-logo"
                >
                    <Grid container spacing={2} className='partner-logo-row'>
                        {partners.map((item, key) => (
                            <Grid key={key} size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
                                <CardComponent
                                    imageSrc={item.fields?.icon}
                                    title={item.fields.title}
                                    description={item.fields.description}
                                    variant="v2"
                                    key={key}
                                    // showReadMoreBtn={true}
                                    btnText={item.fields.cta?.[0]?.title}
                                    link={removeInternalPrefix(item.fields.cta?.[0]?.url)}
                                />
                            </Grid>
                        ))}
                    </Grid>
                </MotionBox>
            )}
        </Box>
    )
}