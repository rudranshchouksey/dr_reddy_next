/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
'use client';

import React from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import rightIcon from '@/assets/images/Chevron- Right.png';
import Link from "next/link";
import Button from "@/components/common/Button/Button";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";
import { removeBrTags } from "@/utils/paraFuncts";
import { removeInternalPrefix } from "@/utils/normalizeUrls";

export type BannerProps = {
  headline: string;
  sub_headline: string;
  banner_image: string;
  banners: {
    type: string;
    fields: {
      headline: string;
      cta: {
        url: string,
        text: string
      }[],
      sub_headline: string,
    };
  }[];
};

function highlightText(text: string, targets: string[], color: string): string {
  let highlightedText = text;

  targets.forEach(target => {
    const escapedTarget = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // escape regex chars
    const regex = new RegExp(escapedTarget, 'g');
    highlightedText = highlightedText.replace(
      regex,
      `<span style="color: ${color};">${target}</span>`
    );
  });

  return highlightedText;
}

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const Banner = ({ headline, sub_headline, banner_image, banners }: BannerProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
  const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

  const coloredText = highlightText(
    sub_headline,
    ["increasing access, reducing costs, empowering staff", "uplifting communities"],
    "#099768"
  );

  return (
    <Box sx={{ mb: isMobile? "120px" : "200px", maxWidth: "1920px", mx: "auto", pb: 0 }} className="top-banner-section-style-1 green-gradient">
      <ReddyTypography
        sx={{ mb: isMobile ? "59px" : "149px", px: isMobile ? "16px" : "40px" }}
        variant="H1"
      >
        {headline}
      </ReddyTypography>

      <MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)}>
        <ReddyTypography
          sx={{ my: isMobile ? "40px" : "100px", px: isMobile ? "16px" : "40px" }}
          variant="H3"
        >
          {isMobile ? removeBrTags(coloredText) : coloredText}
        </ReddyTypography>
      </MotionTitleBox>

      <MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)} sx={{ px: isMobile ? "0" : "40px" }}>
        <Box
          sx={{
            width: "100%",
            height: isMobile ? "320px" : "400px",
            backgroundImage: `url(${banner_image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: isMobile ? "0" : "8px"
          }}
        >
          <Box
            sx={{
              width: "100%",
              height: "100%",
              background: isMobile ? "linear-gradient(180deg, rgba(0, 0, 0, 0) 52.19%, rgba(0, 0, 0, 0.29871) 61.45%, #000000 89.22%)" : "linear-gradient(90deg, #000000 0%, rgba(0, 0, 0, 0) 61.28%)",
              px: isMobile ? "16px" : "24px",
              color: "var(--surface-100)",
              position: "relative",
              borderRadius: isMobile ? "0" : "8px"
            }}
          >
            <Box sx={{ position: "absolute", bottom: isMobile ? "16px" : "24px", width: "calc(100% - 32px)" }}>
              {banners.map((banner, index) => (
                <Box key={index}>
                  {
                    isMobile ? (
                      <Link
                        href={removeInternalPrefix(banner.fields.cta[0]?.url) || "#"}
                        style={{
                          color: "var(--surface-100)",
                          marginBottom: "6px",
                          textDecoration: "none"
                        }}
                      >
                        <ReddyTypography sx={{ display: "flex", alignItems: "center", gap: "10px", }} variant="B1">
                          {banner.fields.headline} <img src={rightIcon.src}  width="24" height="24" />
                        </ReddyTypography>
                      </Link>
                    ) : (
                      <ReddyTypography variant="H4" sx={{ mb: "8px" }}>
                        {banner.fields.headline}
                      </ReddyTypography>
                    )
                  }

                  <ReddyTypography variant="B3">{banner.fields.sub_headline}</ReddyTypography>

                  <Button
                    variant="link_cta_bright_purple"
                    href={removeInternalPrefix(banner.fields.cta[0]?.url) || "#"}
                    sx={{
                      display: isMobile ? "none" : "flex",
                      width: "fit-content",
                      marginTop: "16px",
                    }}
                  >
                    {banner.fields.cta[0]?.text || "Learn more"}
                  </Button>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </MotionDescBox>
    </Box>
  );
};

export default Banner;
