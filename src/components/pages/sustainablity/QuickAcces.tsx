/* eslint-disable @next/next/no-img-element */
'use client'

import React from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import Link from 'next/link';
import rightBtn from '@/assets/images/arrow-right-solid.svg';
import Button from "@/components/common/Button/Button";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/constants/animation";
import { removeInternalPrefix } from "@/utils/normalizeUrls";

// Decode escaped unicode characters and HTML entities
function decodeHtml(input: string): string {
  try {
    const decoded = JSON.parse(`"${input}"`);
    const div = document.createElement("div");
    div.innerHTML = decoded;
    return div.textContent || decoded;
  } catch {
    return input;
  }
}

export type QuickAccessProps = {
  headline: string;
  qa_items: {
    fields: {
      image: string;
      title: string;
      description: string;
      cta: {
        url: string;
        title: string;
      }[];
    };
  }[];
};

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const QuickAccessSection = ({ headline, qa_items }: QuickAccessProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
  const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

  return (
    <Box sx={{ paddingInline: isMobile ? "16px" : "40px", my: isMobile ? "95px" : "150px" }}>
      <MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)}>
        <ReddyTypography color="var(--neutral-100)" variant="H2" sx={{ mb: isMobile ? "40px" : "42px" }}>{headline}</ReddyTypography>
      </MotionTitleBox>

      <MotionDescBox
        ref={descBoxRef}
        {...fadeInUp(descBoxInView)}
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          gap: isMobile ? "16px" : "24px"
        }}
      >
        {qa_items.map((item, i) => {
          const { fields } = item;
          const description = decodeHtml(fields.description);

          return (
            <Box
              key={i}
              sx={{
                backgroundColor: "var(--surface-500)",
                padding: isMobile ? "16px 12px" : "24px 33px 24px 24px",
                borderRadius: "8px",
                flex: isMobile ? "unset" : "1"
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: isMobile ? "16px" : "17px" }}>
                <img src={fields.image} alt={fields.title}
                  width={isMobile ? "32px" : "48px"}
                  height={isMobile ? "32px" : "48px"}
                />
                {
                  isMobile && fields.cta.map((cta, key) => (
                    <Link key={key} href={removeInternalPrefix(cta.url)}>
                      <img src={rightBtn.src} alt={cta.title} width="24" height="24" />
                    </Link>
                  ))
                }
              </Box>
              <ReddyTypography variant="H4" sx={{ mb: "4px" }}>{fields.title}</ReddyTypography>
              {!isMobile && description && description != null && description != 'undefined' && description.trim() !== "" && (
                <ReddyTypography variant="B2" sx={{ mb: "18px" }}>
                  {description}
                </ReddyTypography>
              )}
              {
                !isMobile && fields.cta.map((cta, key) => (
                  <Button key={key} href={removeInternalPrefix(cta.url)} variant="link_cta" sx={{ width: "fit-content" }}>
                    {cta.title}
                  </Button>
                ))
              }
            </Box>
          );
        })}
      </MotionDescBox>
    </Box>
  );
}

export default QuickAccessSection;
