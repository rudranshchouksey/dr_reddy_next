/* eslint-disable @next/next/no-img-element */
'use client'

import React, { useState } from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import "@/assets/styles/sustainablityFutureTabs.scss"
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";

import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import { Tab } from '@mui/material';
import '@/components/pages/contact-us/style.scss';

export type ImpactEnvProps = {
  headline: string,
  ie_items: {
    fields: {
      title: string,
      ie_cards: {
        fields: {
          image: string,
          title: string,
          highlighted: string
        }
      }[]
    }
  }[]
}

function highlightText(title: string, highlight: string) {
  const parts = title.split(highlight);
  return (
    <>
      {parts[0]}
      <span style={{ color: "#048904", fontWeight: 600 }}>{highlight}</span>
      {parts[1]}
    </>
  );
}

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const ImpactEnvSection = ({ headline, ie_items }: ImpactEnvProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
  const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

  const tabList = ie_items.map((item, index) => ({
    label: item.fields.title,
    value: `tab-${index}`,
  }));

  const [activeTab, setActiveTab] = useState(tabList?.[0]?.value || '');

  const selectedIndex = tabList.findIndex((t) => t.value === activeTab);

  // Fallback if something goes wrong (e.g., bad tab value)
  const selectedItem = ie_items[selectedIndex] ?? ie_items[0];

  return (
    <Box sx={{ paddingInline: isMobile ? "16px" : "40px", my: isMobile ? "95px" : "150px", py: 0 }} className="top-banner-section-style green-gradient">
      <MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)}>
        {/* <Typography
          variant="h2"
          sx={{ color: "var(--neutral-100)", mb: isMobile ? "40px" : "48px" }}
          dangerouslySetInnerHTML={{ __html: headline }}
        /> */}
        <ReddyTypography color="var(--neutral-100)" variant="H2"><div dangerouslySetInnerHTML={{ __html: headline }} /></ReddyTypography>
      </MotionTitleBox>

      <MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)} className="impact_env_tabs country-tab">
        <TabContext value={activeTab}>
          <Box className='country-tab-wrap'>
            <TabList className='country-tab-list' onChange={(_event: React.SyntheticEvent, newValue: string) => setActiveTab(newValue)} aria-label={`Tabs implementing`} {...(isMobile ? { variant: 'scrollable', scrollButtons: "auto", sx: { margin: "unset !important" } } : {})}>
              {tabList?.map((ele, index) => (
                <Tab
                  key={index}
                  label={ele.label}
                  className="para-2 text-global font-weight-700"
                  value={ele.value}
                  sx={{
                    "&.MuiTab-root": {
                      textTransform: "capitalize !important",
                    }
                  }}
                />
              ))}
            </TabList>
          </Box>
        </TabContext>

        <Box
          sx={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? "16px" : "24px"
          }}
        >
          {selectedItem?.fields?.ie_cards.map((item, cardindex) => (
            <Box
              key={cardindex}
              sx={{
                backgroundColor: "var(--surface-400)",
                padding: isMobile ? "16px 16px 20px 16px" : "24px 54px 60px 24px",
                borderRadius: "8px",
                flex: "1"
              }}
            >
              <img
                src={item.fields.image}
                alt={item.fields.title}
                width={isMobile ? "32px" : "48px"}
                height={isMobile ? "32px" : "48px"}
                style={{ objectFit: "contain", marginBottom: "16px", objectPosition: "left center" }}
              />
              <ReddyTypography variant="H3">
                {highlightText(item.fields.title, item.fields.highlighted)}
              </ReddyTypography>
            </Box>
          ))}
        </Box>
      </MotionDescBox>
    </Box>
  );
};


export default ImpactEnvSection;