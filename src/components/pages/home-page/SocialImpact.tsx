"use client"

import { Typography, Box, Grid } from "@mui/material"
import InfoBannerBox from "@/components/common/ui/InfoBannerBox";
import CardComponent from "@/components/common/ui/Cards";
import Button from "@/components/common/Button/Button";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { transition } from "@/lib/constants/animation";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import { useIsMobile } from "@/lib/hooks/useMobile";

type CTA = {
    url: string;
    title: string;
};

type FeaturedCard = {
    type: 'card_without_image';
    fields: {
        card_title: string;
        card_description: string;
        cta: CTA[];
        tags: string;
        image: string;
    };
};

export type SustainabilitySection = {
    background_media: string;
    cta: CTA[];
    featured_cards: FeaturedCard[];
    headline: string;
    subtitle: string;
    overlay_text: string;
    tag: string;
    title: string;
};

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

export default function SocialImpact({ headline, subtitle, cta, background_media, featured_cards, overlay_text, tag, title }: SustainabilitySection) {

    const { ref: titleRef, inView: titleinView } = useInViewOnce(0.1);
    const { ref, inView } = useInViewOnce(0.1);

    const isMobile = useIsMobile();

    const visibleCards = isMobile ? featured_cards?.slice(0, 2) : featured_cards;

    return (
        <Box className="social-impact-section">
            <Box className="main-wrp">
                <MotionTitleBox
                    ref={titleRef}
                    initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                    animate={titleinView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                    transition={transition}
                    className='slider-section-title mobile-horizontal-padding'
                    sx={{ alignItems: isMobile ? "" : "start" }}
                >
                    <Typography className="title" variant="h2">
                        <div dangerouslySetInnerHTML={{ __html: headline }} />
                        {subtitle && <Typography className={`para-5 text-gray`} mt={2} dangerouslySetInnerHTML={{ __html: subtitle }} />}
                    </Typography>
                    {(cta?.length) ? (
                        <Button
                            variant="primary_button"
                            hideOnMobile={true}
                            href={removeInternalPrefix(cta?.[0]?.url)}
                        >
                            {cta?.[0]?.title}
                        </Button>
                    ) : null}
                </MotionTitleBox>

                <MotionDescBox
                    ref={ref}
                    initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                    animate={inView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                    transition={transition}
                >
                    <InfoBannerBox
                        title={title}
                        subTitle={overlay_text}
                        imageSrc={background_media}
                        badgeTitle={tag}
                        btnText={cta?.[1]?.title}
                        link={""}
                        variant="v2"
                    />

                    <Box className="social-impact-wrp" sx={{ marginTop: "32px" }}>
                        <Grid container spacing={2}>
                            {visibleCards?.map((item, index) => (
                                <Grid key={index} size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
                                    <CardComponent
                                        title={item.fields.card_title}
                                        description={item.fields.card_description}
                                        variant="v3"
                                        btnText={item.fields.cta?.[0]?.title}
                                        link={""}
                                        imageSrc={item.fields.image}
                                        badgeText={item.fields.tags}
                                    />
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </MotionDescBox>

                <Box className="helping-show-all-btn">
                    <Button variant="primary_button" showOnMobile={true} href={removeInternalPrefix(cta?.[0]?.url)}>{cta?.[0]?.title}</Button>
                </Box>
            </Box>
        </Box>
    )
}