"use client";

import { Box } from '@mui/material';
import React from 'react';
import PlayButton from '@/components/common/Button/PlayButton';
import '@/assets/styles/carousel-video-text-block-style.scss';

type CarouselVideoTextBlockProps = {
    titleTag: string;
    headingBody: string;
};

const CarouselVideoTextBlock = ({ titleTag, headingBody }: CarouselVideoTextBlockProps) => {
    return (
        <Box className="carousel-video-text-block">
            <Box className='carousel-video-text-block-box-1'>
                <span className='para-4 font-weight-400 titleTag' dangerouslySetInnerHTML={{ __html: titleTag }} />
                <p className='para-1 font-weight-700 headingBody' dangerouslySetInnerHTML={{ __html: headingBody }} />
            </Box>
            <Box className='carousel-video-text-block-box-2'>
                <PlayButton />
            </Box>
        </Box>
    );
}

export default CarouselVideoTextBlock;