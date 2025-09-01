/* eslint-disable @next/next/no-img-element */
'use client'

import { Box, useMediaQuery, useTheme } from "@mui/material";
import React from "react";
import ReddyTypography from "./ReddyTypography";
import Button from "./Button/Button";

type Props = {
    imageSrc: string;
    altText: string;
    title: string;
    subtitle?: string;
    btnText?: string;
    btnUrl?: string;
};

const BaseBannerWithText = ({ imageSrc, altText, title, subtitle, btnText, btnUrl }: Props) => {
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
    return (
        <Box sx={{ position: "relative", height: "496px", borderRadius: "12px", overflow: "hidden", mb: "20px" }}>
            <img
                src={imageSrc}
                alt={altText}
                style={{ verticalAlign: "top", width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div
                style={{
                    backgroundImage: isSmallScreen ? "linear-gradient(to top, rgba(0, 0, 0, 1), rgba(0, 0, 0, .35), rgba(0, 0, 0, 0))" : "linear-gradient(to right, rgba(0, 0, 0, 1), rgba(0, 0, 0, .5), rgba(0, 0, 0, 0))",
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: isSmallScreen ? "100%" : "60%",
                    height: "100%",
                }}
            />

            <Box
                sx={{
                    position: "absolute",
                    zIndex: 9999,
                    bottom: "32px",
                    left: isSmallScreen ? "16px" : "32px",
                    // transform: "translate(-50%, -50%)",
                    color: "#FFFFFF",
                    maxWidth: "500px"
                }}
            >
                <ReddyTypography variant="H2" sx={{ lineHeight: "120%", mb: 2 }}>
                    {title}
                </ReddyTypography>
                {subtitle && (
                    <ReddyTypography sx={{ lineHeight: "160%", mb: 4 }} variant="B3">
                        {subtitle}
                    </ReddyTypography>
                )}
                {btnText && btnUrl && (
                    <Button sx={{ width: "fit-content" }} variant="primary_button" href={btnUrl}>
                        {btnText}
                    </Button>
                )}
            </Box>
        </Box>
    );
};

export default BaseBannerWithText;
