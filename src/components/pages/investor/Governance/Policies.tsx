'use client';

import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import { subtabs } from "./Tabs";
import TabListComponent from "@/components/common/TabListComponent";
import ReddyTypography from "@/components/common/ReddyTypography";
import '@/assets/styles/investors.scss';
import PoliciesListing from "./PoliciesListing";
import DocumentListing from "./DocumentListing";
import CertificateListing from "./CertificateListing";

interface TabItem {
  fields: {
    sub_tabs?: {
      fields: subtabs;
    }[];
  };
}

interface CommunicationTabsProps {
  data: TabItem;
}

// Convert label to URL-safe hash (kebab-case)
const toHash = (label: string) =>
  label.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, "");

const Policies = ({ data }: CommunicationTabsProps) => {
  const subTabs = data.fields.sub_tabs || [];

  const formattedTabList = subTabs.map((tab) => ({
    label: tab.fields.label,
    value: toHash(tab.fields.label),
  }));

  const defaultTab = formattedTabList[0]?.value || "";
  const [selectedTab, setSelectedTab] = useState<string>(defaultTab);

  // Read hash from URL on mount
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const match = formattedTabList.find((t) => t.value === hash);
    if (match) {
      setSelectedTab(match.value);
    } else {
      setSelectedTab(defaultTab);
    }
  }, [data]);

  // Update hash when tab changes
  const handleChange = (newValue: string) => {
    setSelectedTab(newValue);
    window.history.replaceState(null, "", `#${newValue}`);
  };

  return (
    <Box className="Investor-sub-tabs">
      <ReddyTypography sx={{ pb: "120px" }} variant="H2">
        Policies, Documents & Certificates
      </ReddyTypography>

      <TabContext value={selectedTab}>
        <TabListComponent
          value={selectedTab}
          list={formattedTabList}
          onChange={handleChange}
          paddingleft="0"
        />

        {subTabs.map((item, index) => {
          const value = toHash(item.fields.label);
          return (
            <TabPanel
              key={index}
              value={value}
              sx={{ mb: "100px", padding: 0 }}
            >
              {index === 0 && <PoliciesListing />}
              {index === 1 && <DocumentListing />}
              {index === 2 && <CertificateListing />}
            </TabPanel>
          );
        })}
      </TabContext>
    </Box>
  );
};

export default Policies;