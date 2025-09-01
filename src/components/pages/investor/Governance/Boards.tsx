import React, { useState } from "react";
import {
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ReddyTypography from "@/components/common/ReddyTypography";
import { accordion, modalData } from "./Tabs";
import BoardDirector from "../../who-we-are/our-leaders/BoardDirector";

// Component fallback
const DefaultComponent = () => (
  <ReddyTypography variant="B3">No content provided</ReddyTypography>
);

// Map accordion item index to component
const componentMap: Record<number, React.ComponentType> = {
  0: () => (
    <BoardDirector
      type="newsroom_tabs_info"
      fields={{
        tab: "",
        tab_title: "Composition of Board & Board Committees of Dr. Reddy’s",
        identifier: "",
      }}
    />
  ),
  // Add more mapped components as needed
};

type AnnualReportsTabsListProps = {
  data: {
    fields: {
      modal?: {
        fields: modalData;
      }[];
      accordion?: {
        fields: accordion;
      }[];
    };
  }[];
};

const Boards = ({ data }: AnnualReportsTabsListProps) => {

  const [expanded, setExpanded] = useState<string | false>(false);

  React.useEffect(() => {
    for (const item of data) {
      const accordions = item?.fields?.accordion;
      if (accordions?.length) {
        const firstLabel = accordions[0]?.fields?.headline;
        if (firstLabel) {
          setExpanded(firstLabel);
          break;
        }
      }
    }
  }, [data]);

  const handleChange =
    (panel: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  return (
    <Box>
      {/* Modal Section */}
      <Box mb="100px">
        {data.map((item, key) => {
          const headline = item?.fields?.modal?.[0]?.fields?.headline;
          const description = item?.fields?.modal?.[0]?.fields?.description;

          if (!headline && !description) return null;

          return (
            <Box key={key}>
              {headline && (
                <ReddyTypography sx={{ mb: "40px" }} variant="H2">
                  {headline}
                </ReddyTypography>
              )}
              {description && (
                <ReddyTypography variant="B2">{description}</ReddyTypography>
              )}
            </Box>
          );
        })}
      </Box>

      {/* Accordion Section */}
      <Box>
        {data.map((item, index) => {
          const accordions = item?.fields?.accordion;

          if (!accordions) return null;

          return (
            <Box key={index}>
              {accordions.map((accordionItem, i) => {
                const label = accordionItem?.fields?.headline || `Section ${i + 1}`;
                const Component = componentMap[i] || DefaultComponent;

                return (
                  <Accordion
                    key={i}
                    expanded={(expanded === label)}
                    onChange={handleChange(label)}
                    sx={{
                      boxShadow: "none",
                      borderBottom: "1px solid #ccc",
                      "&::before": { display: "none" },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon sx={{ color: "#6A1B9A" }} />}
                      aria-controls={`${label}-content`}
                      id={`${label}-header`}
                    >
                      <ReddyTypography variant="H4" >
                        {label}
                      </ReddyTypography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Component />
                    </AccordionDetails>
                  </Accordion>
                );
              })}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default Boards;
