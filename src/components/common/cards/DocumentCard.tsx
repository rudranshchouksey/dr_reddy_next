/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import ReddyTypography from "@/components/common/ReddyTypography";
import arrow from "@/assets/images/arrow-right-solid.svg";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import '@/assets/styles/cards.scss'

type DocumentCardProps = {
  title: string;
  className?: string;
  date: string;
  label: string;
  card_link: string,
};

const DocumentCard: React.FC<DocumentCardProps> = ({
  title,
  label,
  date,
  card_link
}) => {

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <a href={card_link} style={{ textDecoration: "none", display: "inline-block" }} className="document-card">
      <Box sx={{
        padding: "16px",
        borderRadius: "8px",
        backgroundColor: "var(--surface-500)",
        width: isSmallScreen ? "328px" : "400px",
        display: "flex",
        gap: isSmallScreen ? "16px" : "24px"
      }}>

        <Box>
          <ReddyTypography variant="B1" sx={{
            marginBottom: isSmallScreen ? "12px" : "16px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            color: "var(--neutral-100)"
          }}>
            {title}
          </ReddyTypography>

          <ReddyTypography variant="Tg" sx={{ color: ("var(--neutral-200)") }}>
            {label} | {date}
          </ReddyTypography>
        </Box>

        <img src={arrow.src} alt={title} width="24" height="24" />
      </Box>
    </a>
  );
};

export default DocumentCard;
