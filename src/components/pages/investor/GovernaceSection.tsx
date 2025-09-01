'use client';

import React from "react";
import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { transition } from "@/lib/constants/animation";
import Button from "@/components/common/Button/Button";
import ReddyTypography from "@/components/common/ReddyTypography";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

export type GovernaceSectionProps = {
    headline: string,
    cta: {
        url: string,
        title: string,
    }
    cards: {
        desc: string,
        cta: {
            href: string,
            title: string,
        }
    }[]
};


const MotionBox = motion(Box);

const MotionTitleBox = motion(Box);
const GovernaceSection = ({ headline, cards, cta }: GovernaceSectionProps) => {
    const { ref: ref3, inView: inView3 } = useInViewOnce(0.1);
    const { ref: titleRef3, inView: titleinView3 } = useInViewOnce(0.1);

    const theme = useTheme()
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'))

    return (
        <Box
            sx={{
                maxWidth: "1920px",
                mx: "auto",
                paddingInline: isSmallScreen
                    ? "16px"
                    : "40px",
                marginTop: isSmallScreen ? "120px" : "160px"
            }}>

            <Box className="therapy-section" sx={{ padding: "0px" }}>

                <MotionTitleBox
                    ref={titleRef3}
                    initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                    animate={titleinView3 ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                    transition={transition}
                    className='slider-section-title'
                >
                    <Typography className="title" variant="h2">
                        {headline}
                    </Typography>
                    <Button variant="primary_button" href={cta.url} hideOnMobile={true}>{cta.title}</Button>
                </MotionTitleBox>

                <MotionBox
                    ref={ref3}
                    initial={{ opacity: 0, y: 113, visibility: "hidden" }}
                    animate={inView3 ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 113, visibility: "hidden" }}
                    transition={transition}
                    className="therapy-wrp"
                >
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: isSmallScreen ? "repeat(1, 1fr)" : "repeat(3, 1fr)",
                            rowGap: "30px",
                            columnGap: "32px",
                        }}
                    >
                        {cards.map((item, idx) => (
                            <Box
                                key={idx}
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    paddingBottom: "30px",
                                    borderBottom: "1px solid #eaeaea",
                                }}
                            >
                                <a
                                    href={item.cta.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        color: "initial",
                                        height: "100%",
                                        display: "flex",
                                        flexDirection: "column",
                                    }}
                                >
                                    <ReddyTypography
                                        sx={{
                                            display: "flex",
                                            alignItems: "start",
                                            justifyContent: "space-between",
                                            paddingRight: "24px",
                                        }}
                                        variant="H4"
                                        fontWeight={700}
                                    >
                                        {item.cta.title}
                                        {isSmallScreen && (
                                            <KeyboardArrowRightIcon sx={{ fill: "#5225b5", width: "32px", height: "32px" }} />
                                        )}
                                    </ReddyTypography>
                                    {!isSmallScreen && (
                                        <ReddyTypography variant="B2">{item.desc}</ReddyTypography>
                                    )}
                                </a>
                                <Button
                                    variant="link_cta"
                                    href={item.cta.href}
                                    hideOnMobile={true}
                                    style={{ marginTop: "16px" }}
                                >
                                    {item.cta.title}
                                </Button>
                            </Box>
                        ))}
                    </Box>
                </MotionBox>
            </Box>
        </Box>
    );
};

export default GovernaceSection;
