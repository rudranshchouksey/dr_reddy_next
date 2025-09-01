"use client"

import { Typography, Box, Grid } from "@mui/material"
import CardComponent from "@/components/common/ui/Cards";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { transition } from "@/lib/constants/animation";
import { removeInternalPrefix } from "@/utils/normalizeUrls";

type CTA = {
    url: string;
    title: string;
};

type GridCardFields = {
    cta: CTA[];
    description: string;
    title: string;
    image: string;
};

type GridCard = {
    type: "grid_card";
    fields: GridCardFields;
};

export type CardBlock = {
    headline: string;
    subtitle: string;
    cards: GridCard[];
};

const MotionTitle = motion(Typography);
const MotionBox = motion(Box);

export default function ProductSection({ headline, subtitle, cards }: CardBlock) {

    const { ref: titleRef, inView: titleinView } = useInViewOnce(0.1);
    const { ref, inView } = useInViewOnce(0.1);

    return (
        <div className="main-wrp">
            <Box className="product-section">
                {(headline || subtitle) && (<MotionTitle
                    ref={titleRef}
                    initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                    animate={titleinView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                    transition={transition}
                    className="title"
                    variant="h2"
                >
                    {headline && <div dangerouslySetInnerHTML={{ __html: headline }} />}
                    {subtitle && <Typography className={`para-5 text-gray`} mt={2} dangerouslySetInnerHTML={{ __html: subtitle }} />}
                </MotionTitle>)}
                <MotionBox
                    ref={ref}
                    initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                    animate={inView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                    transition={transition}
                    className="helping-section"
                >
                    <Grid container spacing={4}>
                        {cards.map((item, key) => (
                            <Grid key={key} className='help-col' size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
                                <CardComponent
                                    imageSrc={item?.fields?.image}
                                    title={item.fields.title}
                                    description={item.fields.description}
                                    variant="v1"
                                    key={key}
                                    link={removeInternalPrefix(item.fields.cta?.[0]?.url)}
                                    btnText={item.fields.cta?.[0]?.title}
                                    showReadMoreBtn={true}
                                    unsetBorderBottom={(cards.length - 1) === key}
                                />
                            </Grid>
                        ))}
                    </Grid>
                </MotionBox>
            </Box>
        </div>
    )
}