"use client";

import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";

import TabListComponent from "@/components/common/TabListComponent";
import CommunicationTabs from "./InvestorsCommunication";
import Equity from "./Equity";
import Analyst from "./Ananlyst";
import ShareholdingPattern from "./ShareholdingPattern";
import UnpaidDividend from "./UnpaidDividend";
import ShareTransferInformation from "./ShareTransferInformation";
import ShareholderInformationTab from "./ShareholderInformationTab";
import EmailAlertBannerSignupForm from "./EmailAlertBannerSignupForm";

type ShareTransferInformationType = {
  title: string;
  name: string;
  address: string;
  phone: string;
  fax: string;
  email: string;
};

type PDFItem = {
  title: string;
  link: string;
};

type TableData = {
  documents: string;
  remarks: string;
};

type Fields = {
  fields: {
    title: string;
  description: string;
  share_transfer_information_list?: { fields: ShareTransferInformationType }[];
  sections: {
    title: string;
    description: string;
  }[];
  table_data: TableData[];
  pdfs_list_data: PDFItem[];
  value: string;
  }
};

type Section = {
  fields: Fields;
};

export interface TabItem {
  fields: {
    label: string;
    investor_sub_tabs: {
      fields: subtabs
    }[];
    share_transfer_information_list: {
      fields: {
        title: string;
        name: string;
        address: string;
        phone: string;
        fax: string;
        email: string;
      }
    }[];
    investor_sections: Section[]
  };
};

export type TabsData = {
  investor_tabs: TabItem[];
};

export interface subtabs {
  label: string
};

// Convert tab label to kebab-case hash
const toHash = (label: string) => label.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "");

const ShareholderTabs = ({ investor_tabs }: TabsData) => {
  const formattedTabList = investor_tabs?.map((tab) => ({
    label: tab.fields.label,
    value: toHash(tab.fields.label),
  })) || [];

  const defaultTab = formattedTabList[0]?.value || "";
  const [selectedTab, setSelectedTab] = useState<string>(defaultTab);

  // Set selected tab from URL hash on mount
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const isValid = formattedTabList.find((t) => t.value === hash);
    if (isValid) {
      setSelectedTab(isValid.value);
    } else {
      setSelectedTab(defaultTab);
    }
  }, [investor_tabs]);

  const handleChange = (newValue: string) => {
    setSelectedTab(newValue);
    window.history.replaceState(null, "", `#${newValue}`);
  };

  return (
    <Box className="location-tab">
      <TabContext value={selectedTab}>
        <TabListComponent
          value={selectedTab}
          list={formattedTabList}
          onChange={handleChange}
          enableMore={true}
        />

        {investor_tabs?.map((item, index) => {
          const value = toHash(item.fields.label);
          return (<TabPanel className="global-tab" key={index} value={value} sx={{ mb: "100px" }}>
            {index === 0 ? <ShareholderInformationTab /> : null}
            {index === 1 ? <CommunicationTabs data={item} /> : null}
            {index === 2 ? <ShareholdingPattern /> : null}
            {index === 3 ? <Equity /> : null}
            {index === 4 ? <Analyst /> : null}
            {index === 5 ? <UnpaidDividend /> : null}
            {index === 6 ? <ShareTransferInformation data={item} /> : null}
          </TabPanel>);
        })}
      </TabContext>
      {investor_tabs && investor_tabs[2] && selectedTab !== toHash(investor_tabs[2].fields.label) && (
        <EmailAlertBannerSignupForm />
      )}
    </Box>
  );
};

export default ShareholderTabs;