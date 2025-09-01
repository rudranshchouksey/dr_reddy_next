'use client';

import React, { useEffect, useState } from "react";
import TabContext from "@mui/lab/TabContext";
import { Box } from "@mui/material";
import TabListComponent from "@/components/common/TabListComponent";
import TabPanel from "@mui/lab/TabPanel";

import '@/components/pages/contact-us/style.scss';
import '@/assets/styles/style.scss';

import DeepdiveTab from "./DeepdiveTab";
import CaseStudiesTab from "./CaseStudiesTab";
import MoleculesThatMatterTab from "./MoleculesThatMatterTab";
import ArticlesAndBlogsTab from "./ArticlesAndBlogsTab";

export interface TabFields {
  tab_title: string;
  tab_slug: string;
}

interface ArticleTabItem {
  fields: TabFields;
}

export type ArticlesAndCaseStudiesTabsProps = {
  article_tabs: ArticleTabItem[];
};

const ArticlesAndCaseStudiesTabs = ({ article_tabs }: ArticlesAndCaseStudiesTabsProps) => {
  const tabList = article_tabs?.map((ele) => ({
    label: ele.fields.tab_title,
    value: ele.fields.tab_slug,
  }));

  const [selectedTab, setSelectedTab] = useState<string>(tabList?.[0]?.value);

  // Set tab based on URL hash on mount
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const tabExists = tabList.find((tab) => tab.value === hash);
    if (tabExists) {
      setSelectedTab(hash);
    }
  }, [tabList]);

  // Update hash in URL when tab changes
  const handleChange = (newValue: string) => {
    setSelectedTab(newValue);
    window.history.replaceState(null, "", `#${newValue}`);
  };

  // Render the tab component matching the slug
  const renderTabContent = (slug: string) => {
    const matchedIndex = article_tabs.findIndex(tab => tab.fields.tab_slug === slug);
    if (matchedIndex === -1) return null;

    switch (matchedIndex) {
      case 0:
        return <ArticlesAndBlogsTab {...article_tabs[matchedIndex].fields} />;
      case 1:
        return <DeepdiveTab {...article_tabs[matchedIndex].fields} />;
      case 2:
        return <MoleculesThatMatterTab {...article_tabs[matchedIndex].fields} />;
      case 3:
        return <CaseStudiesTab {...article_tabs[matchedIndex].fields} />;
      default:
        return null;
    }
  };

  return (
    <Box className="location-tab">
      <TabContext value={selectedTab}>
        <TabListComponent
          value={selectedTab}
          list={tabList}
          onChange={handleChange}
        />
        {tabList?.map((item, key) => (
          <TabPanel className="global-tab" key={key} value={item.value}>
            {renderTabContent(item.value)}
          </TabPanel>
        ))}
      </TabContext>
    </Box>
  );
};

export default ArticlesAndCaseStudiesTabs;