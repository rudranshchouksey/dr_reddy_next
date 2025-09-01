/* eslint-disable @next/next/no-img-element */
"use client";

import React from 'react';
import { Box } from '@mui/material';

interface ImageFrameComponentProps {
  imageUrl: string;
  parentClass?: string;
}

const ImageFrameComponent: React.FC<ImageFrameComponentProps> = ({ imageUrl, parentClass = "" }) => {
  return (
    <Box className={`${parentClass}`}>
      <Box className={`image-frame-component-box`}>
        <img
          src={imageUrl}
          alt="image-url"
        />
      </Box>
    </Box>
  );
};

export default ImageFrameComponent;
