/* eslint-disable @next/next/no-img-element */
"use client";

import React from 'react';
import { Box, Typography } from '@mui/material';
import Button from '@/components/common/Button/Button';
import "@/assets/styles/headers-style.scss";

type CalloutVariant = "desktop_callout_purple" | "desktop_callout_grey";
type MobileSize = "mobile_small" | "mobile_large";

type CalloutProps = {
    variant?: CalloutVariant;
    className?: string;
    mobileSize?: MobileSize;
    imageSrc?: string;
    title: string;
    subTitle: string;
    buttonText: string;
    buttonLink: string;
    openInNewTab?: boolean;
};

const Callouts: React.FC<CalloutProps> = ({
    variant = "desktop_callout_grey",
    mobileSize = "mobile_small",
    className = "",
    imageSrc,
    title,
    subTitle,
    buttonText,
    buttonLink,
    openInNewTab
}) => {
    return (<>
        <Box className={`callouts-card ${variant} ${mobileSize} ${className}`}>
            <Box className='callouts-card-image-text-box'>
                {imageSrc ? (
                    <img
                        src={imageSrc}
                        alt="banner-image"
                        width={56}
                        height={56}
                    />
                ) : null}
                <Box>
                    <Typography variant='h4' className='h4 text-secondary font-weight-700'>{title}</Typography>
                    <Typography className='para-2 text-gray font-weight-400'>{subTitle}</Typography>
                </Box>
            </Box>
            <Box className='callouts-card-button-box'>
                <Button
                    variant='primary_button'
                    href={buttonLink}
                    openInNewTab={openInNewTab}
                >
                    {buttonText}
                </Button>
            </Box>
        </Box>
    </>);
}

export default Callouts