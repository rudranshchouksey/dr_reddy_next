/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import ReddyTypography from "@/components/common/ReddyTypography";
import phone from "@/assets/images/phone.svg";
import location from "@/assets/images/location-card.svg";
import { Box, useTheme, useMediaQuery } from "@mui/material";


type LocationCardProps = {
  title: string;
  className?: string;
  phoneNumber: number;
  address: string;
  label: string;
};

const LocationCard: React.FC<LocationCardProps> = ({
  title,
  label,
  phoneNumber,
  address,
}) => {

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{
      padding : isSmallScreen ? "16px" : "20px",
      borderRadius: "8px",
      backgroundColor: "var(--surface-500)",
      width: isSmallScreen ? "328px" :"375px"
    }}>
      <ReddyTypography variant="Tg" fontWeight={700} sx={{ 
        marginBottom: isSmallScreen ? "12px" : "25px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
        }}>
        {label}
        <img src={location.src} alt="location-icon" width="20" height="20" />
      </ReddyTypography>

      <ReddyTypography variant="B1" sx={{
        marginBottom: isSmallScreen ? "6px" : "8px"
      }}>
        {title}
      </ReddyTypography>

      <ReddyTypography variant="B3" sx={{
        marginBottom: isSmallScreen ? "20px" : "24px"
      }}>
        {address}
      </ReddyTypography>
      <Box sx={{ display: "flex", gap: "6px", alignItems: "center", color: "var(--brand-100)" }}>
        <img src={phone.src} alt="phone" height="24" width="24" />
        <ReddyTypography variant="B3" fontWeight={700}>
          {phoneNumber}
        </ReddyTypography>
      </Box>
    </Box>
  );
};

export default LocationCard;
