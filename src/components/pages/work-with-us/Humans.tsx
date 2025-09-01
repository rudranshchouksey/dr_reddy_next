/* eslint-disable @next/next/no-img-element */
'use client';

import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { Tab } from '@mui/material';
import '@/components/pages/contact-us/style.scss';

import React, { useRef, useState } from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
// import TabListComponent from "@/components/common/TabListComponent";
import ReddyTypography from "@/components/common/ReddyTypography";
import ReddyCarousel from "@/components/common/Carousel";
import '@/assets/styles/work-with-us.scss';
import Button from "@/components/common/Button/Button";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";


export interface HumansTabs {
  type: "humans_tabs";
  fields: {
    ht_items: HTItem[];
    identifier: string;
  };
}

export interface HTItem {
  type: "ht_items";
  fields: {
    title: string;
    identifier: string;
    ht_cards: HTCard[];
  };
}

export interface HTCard {
  type: "ht_cards";
  fields: {
    image: string;
    title: string;
    identifier: string;
  };
}

export type HumanProps = {
  headline: string;
  humans_tabs: HumansTabs[];
};

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const HumansSection = ({ headline, humans_tabs }: HumanProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
  const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

  const items = humans_tabs?.[0]?.fields?.ht_items ?? [];

  const tabList = items.map((item, index) => ({
    label: item.fields.title,
    value: `tab-${index}`,
  }));

  const [activeTab, setActiveTab] = useState(tabList[0]?.value ?? "");

  const selectedIndex = tabList.findIndex((t) => t.value === activeTab);
  const selectedItem = items[selectedIndex];

  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const renderSlides = (cards: HTCard[]) => cards.map((item, i) => (
    <Box
      key={i}
      sx={{
        borderRadius: "8px",
        boxShadow: '0px 0px 16px 0px #5225B51F',
        width: "100%",
        height: "100%",
        border: "1px solid #EAEAEA",
      }}
    >
      <img style={{ borderTopLeftRadius: '8px', borderTopRightRadius: "8px", objectFit: "cover", objectPosition: "center top" }} src={item.fields.image} alt={item.fields.title} height={isMobile ? "208px" : "280px"} width="100%" />
      <ReddyTypography sx={{ padding: "16px 16px 20px 16px" }} variant="B2">{item.fields.title}</ReddyTypography>
    </Box>
  ));

  const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
    setActiveTab(newValue);
  };

  return (
    <Box sx={{ maxWidth: '1920px', mx: "auto" }}>
      <MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)}>
        <ReddyTypography sx={{ textAlign: "center" }} variant="H2">{headline}</ReddyTypography>
      </MotionTitleBox>
      <MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)} sx={{ marginTop: { xs: "40px", lg: "64px" } }} className="HumansectionTabs country-tab">
        {/* <TabListComponent value={activeTab} onChange={setActiveTab} list={tabList} />

        <div style={{ marginTop: "64px", position: "relative" }}>
          {selectedItem && (
            <>
              <ReddyCarousel
                prevRef={(prevRef as React.RefObject<HTMLButtonElement>)}
                nextRef={(nextRef as React.RefObject<HTMLButtonElement>)}
                spaceBetween={0}
                slidesPerView={isMobile ? 1.2 : 3.8}
                loop={true}
                showPagination={true}
                navigation={false}
                slides={renderSlides(selectedItem.fields.ht_cards)}
              />

              <Box
                sx={{
                  display: isMobile ? "none" : "flex",
                  gap: "12px",
                  ml: 2,
                  position: "absolute",
                  right: isMobile ? "16px" : "40px",
                  bottom: "-20px",
                  zIndex: 99,
                }}
              >
                <Button variant="icon_button" ref={prevRef} direction="left" className="arrowBtn" />
                <Button variant="icon_button" ref={nextRef} direction="right" className="arrowBtn" />
              </Box>
            </>
          )}
        </div> */}

        <TabContext value={activeTab}>
          <Box className='country-tab-wrap'>
            <TabList className='country-tab-list' onChange={handleChange} aria-label={`Tabs implementing`} {...(isMobile ? { variant: 'scrollable', scrollButtons: "auto", sx: { margin: "unset !important" } } : {})}>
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

          {tabList?.map((tab, index) => (
            <TabPanel key={index} value={tab.value} sx={{ position: "relative" }}>
              {selectedItem && (
                <Box className="main-wrp" sx={{
                  paddingRight: 0
                }}>
                  <ReddyCarousel
                    prevRef={(prevRef as React.RefObject<HTMLButtonElement>)}
                    nextRef={(nextRef as React.RefObject<HTMLButtonElement>)}
                    spaceBetween={isMobile ? 16 : 32}
                    slidesPerView={isMobile ? 1.2 : 3.8}
                    loop={true}
                    showPagination={true}
                    navigation={false}
                    slides={renderSlides(selectedItem.fields.ht_cards)}
                  />

                  <Box
                    sx={{
                      display: isMobile ? "none" : "flex",
                      gap: "12px",
                      ml: 2,
                      position: "absolute",
                      right: "40px",
                      bottom: "-10px",
                      zIndex: 99,
                    }}
                  >
                    <Button variant="icon_button" ref={prevRef} direction="left" className="arrowBtn" />
                    <Button variant="icon_button" ref={nextRef} direction="right" className="arrowBtn" />
                  </Box>
                </Box>
              )}
            </TabPanel>
          ))}

        </TabContext>

      </MotionDescBox>

    </Box>
  );
};

export default HumansSection;
