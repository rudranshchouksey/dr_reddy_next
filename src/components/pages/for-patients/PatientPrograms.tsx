'use client';

import React, { useState } from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import ReddyAccordion from "@/components/common/accordion";
import ImageCard from "@/components/common/cards/ImageCard";
import Button from "@/components/common/Button/Button";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import { removeBrTags } from "@/utils/paraFuncts";
import { AddIcon, RemoveIcon } from "@/assets/images/svg/icons";

export type PatientProgramsProps = {
  headline: string,
  cta: {
    url: string,
    title: string
  }[],
  ep_items: {
    fields: {
      image: string,
      title: string,
      description: string
    }
  }[]
}

function highlightText(text: string, target: string, color: string): string {
  const highlightedText = text.replace(target, `<br/><span style="color: ${color};">${target}</span>`);
  return highlightedText;
}

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const PatientPrograms = ({ headline, cta, ep_items }: PatientProgramsProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  const [expanded, setExpanded] = useState<number[]>([]);
  const resultText = highlightText(headline, "dedicated programs", "#5225B5");
  const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
  const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

  return (
    <Box sx={{ maxWidth: "1920px", mx: "auto", px: isSmallScreen ? "16px" : "40px", mb: { xs: "45px", lg: "50px" } }}>
      <MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)} sx={{ display: "flex", alignItems: isSmallScreen ? "start" : "center", justifyContent: "space-between", mb: isSmallScreen ? "40px" : "64px" }}>
        <ReddyTypography sx={{ width: isSmallScreen ? "100%" : "60%" }} variant="H2" color="#3f3f3f">
          {removeBrTags(resultText)}
        </ReddyTypography>
        {!isSmallScreen && cta.map((item, i) => (
          <Button key={i} variant="primary_button" href={removeInternalPrefix(item.url)}>{item.title}</Button>
        ))}
      </MotionTitleBox>
      <MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)}>
        {isSmallScreen ? (
          ep_items.map((item, index) => {
            const isItemExpanded = expanded.includes(index);
            const id = `for-patients-accordion-${index}`;
            return (
              <ReddyAccordion
                key={index}
                expandIcon={isItemExpanded ? <RemoveIcon fillColor="#3F3F3F" height={28} width={28} /> : <AddIcon fillColor="#3F3F3F" height={28} width={28} />}
                title={item.fields.title}
                index={index}
                expanded={isItemExpanded}
                id={id}
                onChange={() => {

                  setExpanded((prev) => {
                    const isItemAlreadyExpanded = prev.includes(index);

                    if (isItemAlreadyExpanded) {
                      return prev.filter((i) => i !== index);
                    }

                    return [...prev, index];
                  });
                }}
                direction="down"
                style={{
                  ".MuiButtonBase-root": {
                    gap: "8px",
                  },
                  ".MuiAccordionSummary-expandIconWrapper": {
                    margin: "16px 0 !important",

                    "& > svg": {
                      margin: "0px !important",
                    }
                  }
                }}
              >
                <ImageCard
                  imageSrc={item.fields.image}
                  description={item.fields.description}
                  key={index}
                />
              </ReddyAccordion>
            );
          })
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {ep_items.map((item, key) => (
              <Box sx={{ display: "flex", flexDirection: isSmallScreen ? "column" : "row", gap: "32px", width: "100%", alignItems: isSmallScreen ? "left" : "center" }} key={key}>
                <Box sx={{ borderRadius: "8px", height: isSmallScreen ? "248px" : "240px", width: isSmallScreen ? "100%" : "324px", flexShrink: 0 }}>
                  <img src={item.fields.image} alt={item.fields.title} width="100%" height="100%" style={{ objectFit: "cover", borderRadius: "8px" }} />
                </Box>
                <Box sx={{ maxWidth: "800px" }}>
                  <ReddyTypography variant="B1" fontWeight={700} sx={{ mb: '8px' }}>{item.fields.title}</ReddyTypography>
                  <ReddyTypography variant="B2" color="#6a6a6a">{item.fields.description}</ReddyTypography>
                </Box>
              </Box>
            ))}
          </Box>
        )}

        {isSmallScreen && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Button variant="primary_button" href={removeInternalPrefix(cta?.[0]?.url)}>{cta?.[0].title ?? "Learn More"}</Button>
          </Box>
        )}
      </MotionDescBox>
    </Box>
  )
}

export default PatientPrograms