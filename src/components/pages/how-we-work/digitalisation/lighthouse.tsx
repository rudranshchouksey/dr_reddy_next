/* eslint-disable @next/next/no-img-element */
"use client";

import Button from "@/components/common/Button/Button";
import ReddyTypography from "@/components/common/ReddyTypography";
import { Box, useMediaQuery, useTheme } from "@mui/material";

export type LightHouseProps = {
  logo_url: string;
  title: string;
  description: string;
  button_text: string;
  button_link: string;
  applyTopSpacing?: boolean;
  useGrayBackground?: boolean;
};

const LightHouse = ({ logo_url, title, description, button_text, button_link, applyTopSpacing = true, useGrayBackground }: LightHouseProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <Box
      sx={{
        marginTop: applyTopSpacing ? "120px" : "0",
        marginInline: isSmallScreen ? "0" : "40px",
        borderRadius: "9px",
        backgroundColor: useGrayBackground ? "var(--surface-500)" : "var(--surface-300)",
        padding: isSmallScreen ? "82px 16px" : "32px 40px",
        display: "flex",
        flexDirection: isSmallScreen ? "column" : "row",
        alignItems: "center",
        gap: isSmallScreen && isMediumScreen ? "20px" : "40px"
      }}
    >
      <img src={logo_url} alt={title} width="160px" />
      <Box
        sx={{
          display: "flex",
          flexDirection: isSmallScreen ? "column" : "row",
          justifyContent: "space-between",
          alignItems: "center",
          width: "-webkit-fill-available",
          gap: isSmallScreen && isMediumScreen ? "40px" : "0"
        }}
      >
        <Box sx={{ width: isSmallScreen && isMediumScreen ? "100%" : "640px" }}>
          <ReddyTypography
            variant="H4"
            sx={{
              textAlign: {
                xs: "center",
                lg: "left"
              }
            }}
          >
            {title}
          </ReddyTypography>
          {isSmallScreen ? (
            <ReddyTypography variant="B2" color="#6A6A6A" sx={{ textAlign: "center" }}>
              {description}
            </ReddyTypography>
          ) : (
            <ReddyTypography variant="B3" color="#2a2a2a">
              {description}
            </ReddyTypography>
          )}
        </Box>
        <Button variant="primary_button" href={button_link}>
          {button_text}
        </Button>
      </Box>
    </Box>
  );
};

export default LightHouse;
