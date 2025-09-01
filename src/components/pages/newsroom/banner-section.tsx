'use client';

import React from 'react';
import { Box, Typography } from '@mui/material';
import FooterCard from '@/components/common/Headers/FooterCard';
import Button from '@/components/common/Button/Button';

export type NewsRoomBannerSectionProps = {
    title: string;
    description: string;
    button_text: string;
    button_link: string;
};

const NewsRoomBannerSection: React.FC<NewsRoomBannerSectionProps> = ({ title, description, button_text, button_link }) => {
    return (
        <Box mb={{ xs: 0, lg: 0 }}>
            <FooterCard>
                <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center" }}>
                    <Typography variant='h2' className='h2 text-global font-weight-400' sx={{ mb: 1.5 }}>{title}</Typography>
                    <Typography className='text-gray para-1 font-weight-400'>{description}</Typography>

                    <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 5 }}>
                        <Button variant="primary_button" href={button_link}>{button_text}</Button>
                    </Box>
                </Box>
            </FooterCard>
        </Box>
    );
};

export default NewsRoomBannerSection;
