/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import ReddyTypography from "@/components/common/ReddyTypography";
import phone from "@/assets/images/phone.svg";
import locate from "@/assets/images/locate.svg";
import "@/assets/styles/cards.scss";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import Link from "next/link";


type ContactCardProps = {
  imageSrc: string;
  title: string;
  className?: string;
  phoneNumber: number;
  address: string;
  locateUs: string;
};

const ContactCard: React.FC<ContactCardProps> = ({
  imageSrc,
  title,
  className = "",
  phoneNumber,
  address,
  locateUs,
}) => {

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <div className={`image-card contact-detail ${className}`}>
      {imageSrc && (
        <div className="image-card__image-wrapper">
          <img src={imageSrc} alt={title} className="image-card__img" />
        </div>
      )}

      <div className="image-card__content">
      <ReddyTypography variant="B1" fontWeight={700}>
            {title}
          </ReddyTypography>

          <ReddyTypography variant="B3">
            {address}
          </ReddyTypography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: isSmallScreen ? "column" : "row",
              gap: 1,
              mt: 1,
              color: "var(--brand-100)",
            }}
          >
            {phoneNumber && (
              <Box sx={{ display: "flex", gap: "6px", alignItems: "center" }}>
                <img src={phone.src} alt="phone" height="24" width="24" />
                <ReddyTypography variant="B3" fontWeight={700}>
                  {phoneNumber}
                </ReddyTypography>
              </Box>
            )}

            {locateUs && (
              <Link
                href={locateUs}
                style={{
                  display: "flex",
                  gap: "6px",
                  alignItems: "center",
                  textDecoration: "none",
                }}
              >
                <img src={locate.src} height="24" width="24" alt="locate us" />
                <ReddyTypography
                  variant="B3"
                  fontWeight={700}
                  sx={{ color: "var(--brand-100)" }}
                >
                  Locate Us
                </ReddyTypography>
              </Link>
            )}
          </Box>
      </div>
    </div>
  );
};

export default ContactCard;
