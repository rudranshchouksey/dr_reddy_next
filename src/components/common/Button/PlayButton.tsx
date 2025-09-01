"use client";

import React from "react";
import { Box, IconButton, BoxProps } from "@mui/material";
import "@/assets/styles/button-style.scss";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";

interface PlayButtonProps extends BoxProps {
  containerClass?: string;
}

const PlayButton: React.FC<PlayButtonProps> = ({ containerClass = "", ...rest }) => {
  return (
    <Box className={`default-btn-style ${containerClass}`} {...rest}>
      <IconButton className="play-btn" aria-label="play-button">
        <PlayArrowRoundedIcon />
      </IconButton>
    </Box>
  );
};

export default PlayButton;
