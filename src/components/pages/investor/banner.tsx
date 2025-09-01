'use client';

import React from "react";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import Button from "@/components/common/Button/Button";
import { removeInternalPrefix } from "@/utils/normalizeUrls";

export type InvestorBannerProps = {
  image: string,
  eyeborw: {
    event_type: string,
    date: string
  },
  title: string,
  decription: string,
  cta: {
    url: string,
    title: string
  }[],
  headline?: "Investors",
  paddingZero?: string,
}

const Investorbanner = ({ image, eyeborw, title, decription, cta, headline, paddingZero }: InvestorBannerProps) => {
  const theme = useTheme()
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'))

  return (
    <Box
      sx={{
        maxWidth: "1920px",
        mx: "auto",
        paddingInline: paddingZero
          ? "0"
          : isSmallScreen
            ? "16px"
            : "40px",
        mt: "64px",
        mb: "200px",
      }}
    >
      <ReddyTypography variant="H1">{headline}</ReddyTypography>
      <Box sx={{
        mt: '95px',
        display: "flex",
        gap: "80px",
        flexDirection: isSmallScreen ? "column" : "row",
        alignItems: isSmallScreen ? "center" : "left",
      }}>
        <Box sx={{ flex: "1" }} width={isSmallScreen ? "100%" : "auto"}>
          <img src={image} alt={title} width="100%"  style={{ borderRadius: "8px", maxHeight: isSmallScreen ? "224px" : "400px", height: "100%", objectFit: "cover", objectPosition: "top center" }} />
        </Box>
        <Box flex={1} mt={isSmallScreen ? 0 : "24px"} sx={{
          display: "flex",
          alignItems: isSmallScreen ? "center" : "left",
          flexDirection: "column"
        }}>
          <Box sx={{
            display: "flex",
            gap: "3px",
            mb: "14px",
            alignItems: "center"
          }}>
            <ReddyTypography variant="B3">{eyeborw.event_type}</ReddyTypography>
            <span>|</span>
            <ReddyTypography variant="Tg">{eyeborw.date}</ReddyTypography>
          </Box>
          <ReddyTypography sx={{ mb: "8px" }} variant="H3">{title}</ReddyTypography>
          <ReddyTypography sx={{ textAlign: isSmallScreen ? "center" : "left", }} variant="B2">{decription}</ReddyTypography>
          <Box sx={{
            display: "flex",
            flexDirection: isSmallScreen ? "column" : "row",
            gap: isSmallScreen ? "16px" : "5px",
            mt: "32px",
            alignItems: "center",
          }}>
            {
              cta.map((item, key) => {
                if (key === 0) {
                  return <Button key={key} variant="primary_button" href={removeInternalPrefix(item.url)}>{item.title}</Button>;
                } else {
                  return <Button key={key} variant="link_cta" href={removeInternalPrefix(item.url)}>{item.title}</Button>;
                }
              })
            }
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default Investorbanner