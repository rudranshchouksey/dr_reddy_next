/* eslint-disable @next/next/no-img-element */
"use client";

import { Typography, Box, Grid } from "@mui/material";
import Slider from "react-slick";
import Button from "@/components/common/Button/Button";
import { useState } from "react";
import { VideoModelDialog } from "@/components/common/Dialog/Dialog";
import PlayButton from "@/components/common/Button/PlayButton";
import { useIsMobile } from "@/lib/hooks/useMobile";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { transition } from "@/lib/constants/animation";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import ReddyTypography from "@/components/common/ReddyTypography";

type CTA = {
    url: string;
    title: string;
};

type SliderItemFields = {
    eyebrow?: string;
    title: string;
    background_video: string;
    thumbnail: string;
};

type SliderItem = {
    type: "slider_items";
    fields: SliderItemFields;
};

export type SliderSectionProps = {
    cta: CTA[];
    headline: string;
    subtitle: string;
    slider_items: SliderItem[];
};

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

export default function SliderSection({ headline, subtitle, cta, slider_items }: SliderSectionProps) {

    const { ref: titleRef, inView: titleinView } = useInViewOnce(0.1);
    const { ref, inView } = useInViewOnce(0.1);
    const [open, setOpen] = useState(false);
    const [seletedvideo, setSeletedvideo] = useState("");
    const isMobile = useIsMobile(575);

    const HandlePlayBtnClick = (url: string) => {
        setSeletedvideo(url);
        setOpen(true);
    }

    const settings = {
        dots: true,
        arrows: true,
        infinite: true,
        speed: 500,
        slidesToScroll: 1,
        autoplay: false,
        variableWidth: true,
        // padding: 10,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    // variableWidth: true,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1.1,
                    arrows: false,
                    loop: true,
                    variableWidth: false,
                },
            },
        ],
    };

    const CarouselItems = { items: slider_items as SliderItem[] };

    return (
        <div className={isMobile ? "" : "main-wrp"}>
            <Box className="slider-section deep">
                <MotionTitleBox
                    ref={titleRef}
                    initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                    animate={titleinView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                    transition={transition}
                    className='slider-section-title'
                    sx={{ px: isMobile ? "16px" : "0", alignItems: isMobile ? "" : "start" }}
                >
                    <Typography className="title" variant="h2">
                        <div dangerouslySetInnerHTML={{ __html: headline }} />
                        {subtitle && <Typography className={`para-5 text-gray`} mt={2} dangerouslySetInnerHTML={{ __html: subtitle }} />}
                    </Typography>
                    <Button variant="primary_button" href={removeInternalPrefix(cta?.[0].url)} hideOnMobile={true}>{cta?.[0].title}</Button>
                </MotionTitleBox>

                <MotionDescBox
                    ref={ref}
                    initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                    animate={inView ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                    transition={transition}
                    className='slider-wrp'
                >
                    {isMobile ? (
                        <Box className='slider-box'
                            sx={
                                {
                                    pl: isMobile ? "8px" : "0"
                                }
                            }>
                            <Slider {...settings}>
                                {CarouselItems?.items?.map((ele, index) => (
                                    <Box key={index} className='slider-item'
                                        sx={
                                            {
                                                pl: isMobile ? "16px" : "0"
                                            }
                                        }
                                    >
                                        <Box className='slider-item-img'>
                                            <img src={ele?.fields?.thumbnail} alt="My photo" loading="lazy" style={{ objectPosition: "right" }} />
                                            <Box className='slider-item-text'>
                                                <Box>
                                                    <Typography variant="body1">{ele.fields?.title}</Typography>
                                                    <Typography variant="h3">{ele.fields?.eyebrow}</Typography>
                                                </Box>
                                                {isMobile ?
                                                    <PlayButton onClick={() => HandlePlayBtnClick(ele.fields?.background_video)} sx={{ width: "100%" }} />
                                                    :
                                                    <Box className='play' onClick={() => HandlePlayBtnClick(ele.fields?.background_video)}>
                                                        <PlayButton />
                                                    </Box>
                                                }
                                            </Box>
                                        </Box>
                                    </Box>
                                )) ?? []}
                            </Slider>
                        </Box>
                    ) : (
                        <Box className='slider-box'>
                            <Grid container spacing={4}>
                                {CarouselItems?.items?.map((ele, index) => (
                                    <Grid key={index} size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
                                        <Box className='slider-item'>
                                            <Box className='slider-item-img'>
                                                <img src={ele?.fields?.thumbnail} alt={`${ele.fields?.title} imgae`} loading="lazy" />
                                                <Box className='slider-item-text' sx={{ gap: "25px !important", alignItems: "end !important", justifyContent: "end !important" }}>
                                                    {/* <Box>
                                                        <Typography variant="body1">{ele.fields?.title}</Typography>
                                                        <Typography variant="h3">{ele.fields?.eyebrow}</Typography>
                                                    </Box> */}
                                                    <Box className='play' onClick={() => HandlePlayBtnClick(ele.fields?.background_video)}>
                                                        <PlayButton />
                                                    </Box>
                                                </Box>
                                            </Box>
                                            <Box mt={1.5}>
                                                <ReddyTypography variant='Tg'>{ele.fields?.title}</ReddyTypography>
                                                <ReddyTypography variant='B1' fontWeight={700}>{ele.fields?.eyebrow}</ReddyTypography>
                                            </Box>
                                        </Box>
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                    )}
                </MotionDescBox>

                <Box className='lern-more-btn text-center slide-btn-more'>
                    <Button variant="primary_button" href={removeInternalPrefix(cta?.[0].url)} showOnMobile={true}>{cta?.[0].title}</Button>
                </Box>
            </Box>

            <VideoModelDialog open={open} setOpen={setOpen}>
                <iframe
                    className='background-video-iframe'
                    src={seletedvideo}
                    allowFullScreen={true}
                    allow="encrypted-media"
                />
            </VideoModelDialog>
        </div>
    );
}