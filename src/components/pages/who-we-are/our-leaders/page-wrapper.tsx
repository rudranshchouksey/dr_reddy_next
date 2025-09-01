"use client";

import React, { Ref } from "react";
import TabListComponent from "@/components/common/TabListComponent";
import TopBanner from "@/components/common/TopBanner";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import Management from "./Management";
import BoardDirector from "./BoardDirector";
import { Box } from "@mui/material";
// import CardComponent from "@/components/common/ui/Cards";
import '@/components/pages/contact-us/style.scss';
import '@/components/pages/who-we-are/about-us/Style.scss';
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";
import LightHouse, { LightHouseProps } from "../../how-we-work/digitalisation/lighthouse";

export type LeadershipHeroSectionProps = {
  headline?: string;
  title?: string;
  sub_headline?: string;
};
export const LeadershipHeroSection: React.FC<LeadershipHeroSectionProps> = ({ title, headline, sub_headline }) => {
  return (<>
    <Box className='main-wrp'>
      <TopBanner
        title={(headline ?? title) as string}
        description={sub_headline ?? ""}
        isContainer={false}
      />
    </Box>
  </>);
};


export type LeadershipCalloutSectionProps = {
  title: string;
  description: string;
  button_text: string;
  button_link: string;
  logo_url: string;
  hasBottomSpacing?: boolean;
} & Pick<LightHouseProps, 'applyTopSpacing'>;

const MotionLeadershipCalloutSectionBox = motion(Box);
export const LeadershipCalloutSection: React.FC<LeadershipCalloutSectionProps> = ({ title, description, button_text, button_link, logo_url, hasBottomSpacing = true, applyTopSpacing }) => {

  const { ref: boxRef, inView: boxInView } = useInViewOnce(0.1);

  return (<>
    <MotionLeadershipCalloutSectionBox ref={boxRef as Ref<HTMLHeadingElement>} {...fadeInUp(boxInView)} className={`${hasBottomSpacing ? "our-founder-card" : ""}`}>
      {/* <CardComponent
        title={title}
        subTitle={description}
        btnText={button_text}
        link={button_link}
        variant="banner_card"
      /> */}
      <LightHouse
        applyTopSpacing={applyTopSpacing ?? false}
        useGrayBackground={true}
        title={title}
        description={description}
        button_text={button_text}
        button_link={button_link}
        logo_url={logo_url}
      />
    </MotionLeadershipCalloutSectionBox>
  </>);
};


export type LeadershipTabInfo = {
  type: "newsroom_tabs_info";
  fields: {
    tab: string;
    tab_title: string;
    identifier: string;
  };
};

export type LeadershipTabsSectionProps = {
  news_tabs: LeadershipTabInfo[];
};

export const LeadershipTabsSection: React.FC<LeadershipTabsSectionProps> = ({ news_tabs }) => {

  const TAB_LIST = news_tabs?.map((item) => ({ label: item.fields.tab_title, value: item.fields.tab }));
  const [selectedTab, setSelectedTab] = React.useState(TAB_LIST[0].value);

  const handleChange = (newValue: string) => {
    setSelectedTab(newValue);
  };

  return (<>
    <Box className="location-tab management-tab">
      <TabContext value={selectedTab}>
        <TabListComponent
          value={selectedTab}
          list={TAB_LIST}
          onChange={handleChange}
        />
        {TAB_LIST.map((item, key) => (
          <TabPanel className="global-tab tabs-mobile-spacing" key={key} value={item.value}>
            {key === 0 ? <Management {...news_tabs[key]} /> : null}
            {key === 1 ? <BoardDirector {...news_tabs[key]} /> : null}
          </TabPanel>
        ))}
      </TabContext>
    </Box>

  </>);
};