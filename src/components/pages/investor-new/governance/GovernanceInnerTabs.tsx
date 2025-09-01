'use client';

import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import TabListComponent from "@/components/common/TabListComponent";
import InternalControlSystem from "./InternalControlSystem";
import BoardsCommittees from "./BoardsCommitee";
import Cobe from "./Cobe";
import Nyse from "./NYSE";
import InfoToStakeHolders from "./InfoToStakeHolders";
import CorporateReports from "./CorporateReports";
import PoliciesAndDocument from "./PoliciesAndDocuments";
import CertificateListing from "./Certificates";
import SocialMediaGuidlines from "./SocialMediaGuidline";

const subTabsData = {
  tabs: [
    { fields: { label: 'Internal Control Systems', value: "internal-control-systems" } },
    { fields: { label: 'Committees of the Board', value: "committees-of-the-board" } },
    { fields: { label: 'Code of Business Conduct and Ethics (COBE)', value: "code-of-business-conduct-and-ethics" } },
    { fields: { label: 'Ombudsperson Reporting', value: "reporting" } },
    { fields: { label: 'Ombudsperson Policy', value: "policy" } },
    { fields: { label: 'Third party Code of Conduct', value: "code-of-conduct" } },
    { fields: { label: 'Compliance with NYSE', value: "compliance-with-nyse" } },
    { fields: { label: 'Information to Stakeholders', value: "information-to-stakeholders" } },
    { fields: { label: 'Corporate Governance Reports', value: "corporate-governance-reports" } },
    { fields: { label: 'Policies and Documents', value: "policies-and-documents" } },
    { fields: { label: 'Data Privacy', value: "data-privacy" } },
    { fields: { label: 'Certificates', value: "certificates" } },
    { fields: { label: 'Social Media Community Guidelines', value: "social-media-community-guidelines" } },
  ]
};

const GovernanceInnerTabs = () => {
  const subTabs = subTabsData.tabs || [];

  const formattedTabList = subTabs.map((tab) => ({
    label: tab.fields.label,
    value: tab.fields.value,
  }));

  const [selectedTab, setSelectedTab] = useState<string>("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const fullHash = window.location.hash.replace("#", ""); // full string after #
      const [, subTab] = fullHash.split("#"); // safely get the second value if exists

      const defaultTab =
        formattedTabList.find((tab) => tab.value === subTab)?.value ||
        formattedTabList[0]?.value;

      setSelectedTab(defaultTab);
    }
  }, [formattedTabList]);


  const handleChange = (newValue: string) => {
    if (newValue === "#more-tab") return;
    const redirectTabValue = formattedTabList[3]?.value;

    if (newValue === redirectTabValue) {
      window.open("https://secure.ethicspoint.eu/domain/media/en/gui/107510/index.html", "_blank");
      return;
    }

    if (newValue == formattedTabList[4]?.value) {
      window.open("https://www.drreddys.com/cms/cms/sites/default/files/2021-12/Ombudsperson.pdf", "_blank");
      return;
    }

    if (newValue == formattedTabList[5]?.value) {
      window.open("https://www.drreddys.com/cms/cms/sites/default/files/static/supplier-code-of-conduct-new.pdf", "_blank");
      return;
    }

    if (newValue == formattedTabList[10]?.value) {
      window.open('/privacy')
      return;
    }
    const mainTab = window.location.hash.split("#")[1] || "reports-and-filing";
    window.history.replaceState(null, "", `#${mainTab}#${newValue}`);
    setSelectedTab(newValue);
  };


  if (!selectedTab) return null;

  return (
    <Box >

      <TabContext value={selectedTab}>
        <TabListComponent
          value={selectedTab}
          list={formattedTabList}
          onChange={handleChange}
          paddingleft="0"
          enableMore={true}
        />

        {subTabs.map((item, index) => {
          const tabValue = item.fields.value;
          return (
            <TabPanel
              key={index}
              value={tabValue}
              sx={{ mb: "100px", padding: 0 }}
              className="main-wrp"
            >
              {index === 0 && <InternalControlSystem />}
              {index === 1 && <BoardsCommittees />}
              {index === 2 && <Cobe />}
              {index === 6 && <Nyse />}
              {index === 7 && <InfoToStakeHolders />}
              {index === 8 && <CorporateReports />}
              {index === 9 && <PoliciesAndDocument />}
              {index === 11 && <CertificateListing />}
              {index === 12 && <SocialMediaGuidlines />}
            </TabPanel>
          );
        })}
      </TabContext>
    </Box>
  );
};

export default GovernanceInnerTabs;
