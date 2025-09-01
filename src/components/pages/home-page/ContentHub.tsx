'use client';

import React, { useRef } from 'react';
import { Box, useTheme, useMediaQuery, Typography } from '@mui/material';
import ReddyCarousel from '@/components/common/Carousel';
import ReddyTypography from '@/components/common/ReddyTypography';
import Button from '@/components/common/Button/Button';
import CardComponent from '@/components/common/ui/Cards';
import Link from 'next/link';
import { removeInternalPrefix } from '@/utils/normalizeUrls';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

const MotionBox = motion(Box);

type CTA = {
    url: string;
    title: string;
};

type ResourceCardFields = {
    title: string;
    description: string;
    eyebrow: string;
    image: string;
    cta?: CTA[];
};

type ResourceCard = {
    type: "resource_cards";
    fields: ResourceCardFields;
};

export type ContentHubTypes = {
    title: string;
    subtitle?: string;
    cta: CTA[];
    resources: ResourceCard[];
    pageTitle?: string;
    usePageTitleOnMobile?: boolean;
};

const ContentHub = ({ resources, title, subtitle, cta }: ContentHubTypes) => {
    const prevRef = useRef<HTMLButtonElement>(null);
    const nextRef = useRef<HTMLButtonElement>(null);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    const { ref: titleRef, inView: isTitleInView } = useInViewOnce(0.1);
    const { ref: carouselRef, inView: isCarouselInView } = useInViewOnce(0.1);

    const actualSlidesPerView = isMobile ? 1.1 : 3.1;
    const disableNavButtons = resources.length <= actualSlidesPerView;

    const cleanUrl = (url: string = "") => url.replace(/^internal:\//, "");

    const isFileLink = (url: string) => {
        return /\.(pdf|docx?|xlsx?|pptx?|zip|csv|jpg|jpeg|png|gif|mp4|mp3)$/i.test(url);
    };

    const getHrefAndTarget = (url?: string) => {
        const cleaned = cleanUrl(url);
        const target = isFileLink(cleaned) ? "_blank" : undefined;
        return { href: cleaned, target };
    };

    return (
        <Box sx={{ py: isMobile ? "95px" : (disableNavButtons ? '100px' : '150px') }}>
            <Box sx={{ px: { xs: 0, lg: 0 }, maxWidth: '1920px', mx: 'auto', position: "relative" }}>
                <MotionBox ref={titleRef} {...fadeInUp(isTitleInView)} display="flex" justifyContent="space-between" alignItems={{ xs: "center", lg: "start" }} mb={{ xs: "40px", lg: "48px" }} className="content-hub-slider" sx={{ px: { xs: 2, lg: 4 } }}>
                    <Box>
                        <ReddyTypography variant="H2" color='var(--neutral-100)' fontWeight={400}>{title}</ReddyTypography>
                        {/* <ReddyTypography variant="B3" color='var(--neutral-200)' fontWeight={400}>
        Hear about Dr. Reddy’s work and culture from our leadership 
        </ReddyTypography> */}
                        {subtitle && <Typography className={`para-5 text-gray`} mt={2} dangerouslySetInnerHTML={{ __html: subtitle }} />}
                    </Box>
                    {!isMobile && <Button href={removeInternalPrefix(cta?.[0]?.url)} variant='primary_button'>{cta?.[0]?.title}</Button>}
                </MotionBox>

                <MotionBox ref={carouselRef} {...fadeInUp(isCarouselInView)} sx={{ pl: { xs: 2, lg: 4 }, position: "relative" }}>
                    <ReddyCarousel
                        slides={
                            resources.map((item, key) => (
                                <Link style={{ color: "initial" }} key={key}  {...getHrefAndTarget(item.fields?.cta ? item.fields.cta[0].url : "")}>
                                    <Box key={key} className='slider-item' sx={{
                                        borderRadius: "8px",
                                        boxShadow: '0px 0px 16px 0px #5225B51F',
                                    }}>
                                        <CardComponent
                                            imageSrc={item.fields.image}
                                            title={item.fields.eyebrow}
                                            subTitle={item.fields.title}
                                            description={item.fields.description}
                                            height={isMobile ? "208px" : "280px"}
                                            variant="v4"
                                        />
                                    </Box>
                                </Link>
                            ))
                        }
                        prevRef={(prevRef as React.RefObject<HTMLButtonElement>)}
                        nextRef={(nextRef as React.RefObject<HTMLButtonElement>)}
                        spaceBetween={24}
                        slidesPerView={actualSlidesPerView}
                        loop={!disableNavButtons}
                        showPagination={true}
                        navigation={false}
                    />

                    {!disableNavButtons && (
                        <Box sx={{ display: isMobile ? "none" : 'flex', gap: '12px', ml: 2, position: "absolute", right: isMobile ? "16px" : "40px", bottom: "-5px", zIndex: "99" }}>
                            <Button variant='icon_button' isDisabled={disableNavButtons} ref={prevRef} direction="left" className="arrowBtn" />
                            <Button variant='icon_button' isDisabled={disableNavButtons} ref={nextRef} direction="right" className="arrowBtn" />
                        </Box>
                    )}

                    {isMobile && (
                        <Box sx={{ display: isMobile ? "flex" : 'none', justifyContent: "center", width: "100%", paddingTop: "32px" }}>
                            <Button href={removeInternalPrefix(cta?.[0]?.url)} variant='primary_button'>{cta?.[0]?.title}</Button>
                        </Box>
                    )}
                </MotionBox>
            </Box>
        </Box>
    );
};

export default ContentHub;
