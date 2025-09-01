"use client";

import React from 'react';
import { Box, BoxProps } from '@mui/material';
import "@/assets/styles/headers-style.scss";

type FooterCardProps = {
    children: React.ReactNode;
} & BoxProps;

const FooterCard: React.FC<FooterCardProps> = ({ children, className, ...rest }) => {
    return (
        <Box className={`footer-cards-container ${className ?? ''}`} {...rest}>
            {children}
        </Box>
    );
};

export default FooterCard;
