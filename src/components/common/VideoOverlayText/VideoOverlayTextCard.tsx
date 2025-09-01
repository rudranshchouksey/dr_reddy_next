"use client";

import React from 'react';
import { Box } from '@mui/material';
import "@/assets/styles/video-overlay-text-block-style.scss";

type VideoOverlayTextBlockProps = {
    titleTag: string;
    headingBody: string;
    subText: string;
};

const VideoOverlayTextBlock = ({ titleTag, headingBody, subText }: VideoOverlayTextBlockProps) => {
    return (
        <Box className="video-overlay-text-block">
            <span className='para-4 font-weight-400 titleTag' dangerouslySetInnerHTML={{ __html: titleTag }} />
            <p className='para-1 font-weight-400 headingBody' dangerouslySetInnerHTML={{ __html: headingBody }} />
            <p className='para-3 font-weight-400 subText' dangerouslySetInnerHTML={{ __html: subText }} />
        </Box>
    );
}

export default VideoOverlayTextBlock;