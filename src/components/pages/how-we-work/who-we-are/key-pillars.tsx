'use client';

import type React from "react";
import { useRef } from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import BaseBannerWithText from "@/components/common/BaseBannerWithText";
import ReddyCarousel from "@/components/common/Carousel";
import { removeInternalPrefix } from "@/utils/normalizeUrls";

export type KeyPillarsProps = {
  headline: string;
  key_pillars_items: {
    fields: {
      background_image: string;
      cta: {
        url: string;
        title: string;
      }[];
      headline: string;
      description: string;
    };
  }[];
};

const decodeHtml = (html: string): string => {
  if (typeof window === "undefined") return html;
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
};

const KeyPillars = ({ headline, key_pillars_items }: KeyPillarsProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const containerRef = useRef<HTMLDivElement>(null);

  const renderSlides = () =>
    key_pillars_items.map((item, i) => (
      <BaseBannerWithText
        key={i}
        imageSrc={item.fields.background_image}
        altText={"our-key-pillars-image"}
        title={decodeHtml(item.fields.headline)}
        subtitle={decodeHtml(item.fields.description)}
        btnText={item.fields.cta?.[0].title}
        btnUrl={removeInternalPrefix(item.fields.cta?.[0].url)}
      />
    ));

  const renderStackingSlides = () =>
    key_pillars_items.map((item, i) => (
      <Box key={i}>
        <BaseBannerWithText
          imageSrc={item.fields.background_image}
          altText={"our-key-pillars-image"}
          title={decodeHtml(item.fields.headline)}
          subtitle={decodeHtml(item.fields.description)}
          btnText={item.fields.cta?.[0].title}
          btnUrl={removeInternalPrefix(item.fields.cta?.[0].url)}
        />
      </Box>
    ));

  return (
    <Box
      sx={{
        my: isSmallScreen ? "95px" : "150px",
        maxWidth: "1920px",
        mx: "auto",
        px: isSmallScreen ? "0" : "0",
      }}
    >
      <Box
        sx={{
          width: isSmallScreen ? "100%" : "971px",
          mx: "auto",
          mb: isSmallScreen ? "40px" : "64px",
        }}
      >
        <ReddyTypography variant="H2" sx={{ textAlign: "center" }}>
          {headline}
        </ReddyTypography>
      </Box>

      {isSmallScreen ? (
        <Box ml={{ xs: 2, lg: 0 }}>
          <ReddyCarousel
            slides={renderSlides()}
            loop
            spaceBetween={15}
            slidesPerView={1.05}
            showPagination
            navigation={false}
          />
        </Box>

      ) : (
        <Box
          ref={containerRef}
          className="main-wrp"
        >
          {renderStackingSlides()}
        </Box>
      )}
    </Box>
  );
};

export default KeyPillars;