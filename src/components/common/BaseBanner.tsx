/* eslint-disable @next/next/no-img-element */
import { Box, BoxProps } from "@mui/material";
import React from "react";

type BaseBannerProps = {
    imageSrc: string;
    altText: string;
    imgStyle?: React.CSSProperties;
} & BoxProps;

const BaseBanner: React.FC<BaseBannerProps> = ({ imageSrc, altText, imgStyle, ...rest }) => {
    return (
        <Box {...rest}>
            <img src={imageSrc} alt={altText} className="w-full h-full object-cover" style={imgStyle} />
        </Box>
    );
};

export default BaseBanner;
