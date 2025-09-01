'use client';

import React from "react";
import { Container } from "@mui/material";
import TabListComponent from "@/components/common/TabListComponent";
import Paragraph from "@/components/common/paragraph";

export type digitalisationTabsProps = {
  items: {
    fields: {
      title: string,
      content: {
        fields: {
          title: string,
          description: string
        }
      }[]
    }
  }[]
};

const DigitalisationTabs = ({ items }: digitalisationTabsProps) => {
  const tabList = items.map((item, index) => ({
    label: item.fields.title,
    value: `tab-${index}`,
  }));
  const [activeTab, setActiveTab] = React.useState(tabList[0].value);

  const selectedIndex = tabList.findIndex((t) => t.value === activeTab);
  const selectedItem = items[selectedIndex]

  return (
    <div style={{ marginTop: "120px" }}>
      <TabListComponent value={activeTab} onChange={setActiveTab} list={tabList} />

      <div style={{ marginTop: "24px" }}>
        {selectedItem?.fields.content.map((entry, idx) => (
          <Container maxWidth="md" key={idx}>
            <Paragraph headline={entry.fields.title} description={entry.fields.description} />
          </Container>
        ))}
      </div>
    </div>
  )
}

export default DigitalisationTabs;