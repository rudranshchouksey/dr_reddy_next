'use client';

import React, {
  // useRef, 
  useState
} from "react";
import { Box, Grid, useMediaQuery, useTheme } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import TabListComponent from "@/components/common/TabListComponent";
// import ReddyCarousel from "@/components/common/Carousel";
// import ArrowButton from "@/components/common/Button/ArrowButton";
import '@/assets/styles/sustainablityFutureTabs.scss';
import ReddyAccordion from "@/components/common/accordion";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";
import { AddIcon, RemoveIcon } from "@/assets/images/svg/icons";

export type SustainableFutureProps = {
  headline: string;
  sf_items: {
    fields: {
      headline: string;
      sf_cards: {
        fields: {
          label: string;
          title: string;
          sub_title: string;
        };
      }[];
    };
  }[];
};

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const SustainableFutureSection = ({ headline, sf_items }: SustainableFutureProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  // const prevRef = useRef<HTMLButtonElement>(null);
  // const nextRef = useRef<HTMLButtonElement>(null);

  const [expanded, setExpanded] = useState<number[]>([]); // support multiple expanded
  const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
  const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

  const tabList = sf_items.map((item, index) => ({
    label: item.fields.headline,
    value: `tab-${index}`,
  }));

  const [activeTab, setActiveTab] = useState(tabList[0]?.value ?? "");
  const selectedIndex = tabList.findIndex((t) => t.value === activeTab);
  const selectedItem = sf_items[selectedIndex];

  const renderSlides = (cards: SustainableFutureProps["sf_items"][number]["fields"]["sf_cards"]) => {

    const displayCards = cards.length >= 5 ? cards.slice(0, 4) : cards;

    return displayCards.map((item, i) => (
      <Grid key={i} size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
        <Box
          sx={{
            background: "#F5F5F5",
            borderRadius: "8px",
            padding: "24px",
            height: "100%",
            width: "100%",
          }}
        >
          <ReddyTypography variant="B2" color="var(--neutral-200)" sx={{ mb: "16px" }}>
            {item.fields.label}
          </ReddyTypography>
          <ReddyTypography variant="H4" color="var(--neutral-100)">{item.fields.sub_title}</ReddyTypography>
        </Box>
      </Grid>
    ));
  };

  return (
    <Box sx={{ width: "100%", my: isMobile ? "95px" : "150px" }}>
      <MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)}>
        <ReddyTypography
          sx={{
            mb: isMobile ? "40px" : "64px",
            paddingInline: isMobile ? "16px" : "40px",
          }}
          color="var(--neutral-100)"
          variant="H2"
        >
          {headline}
        </ReddyTypography>
      </MotionTitleBox>

      <MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)}>
        {isMobile ? (
          <Box className="sustainablity_accordion">
            {sf_items.map((item, index) => {
              const isItemExpanded = expanded.includes(index);
              const id = `sustainable-future-accordion-${index}`;
              return (
                <ReddyAccordion
                  key={index}
                  expandIcon={
                    isItemExpanded
                      ? <RemoveIcon fillColor="#6A6A6A" />
                      : <AddIcon fillColor="#6A6A6A" />
                  }
                  title={item.fields.headline}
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
                      alignItems: "start",
                      gap: "16px",
                    },
                  }}
                >
                  {item.fields.sf_cards.map((card, cardIndex) => (
                    <Box
                      key={cardIndex}
                      sx={{
                        background: "#F5F5F5",
                        borderRadius: "8px",
                        padding: "24px",
                        height: "100%",
                        width: "100%",
                        marginBottom: "12px",
                      }}
                    >
                      <ReddyTypography variant="B2" sx={{ mb: "16px" }}>
                        {card.fields.label}
                      </ReddyTypography>
                      <ReddyTypography variant="H4">
                        {card.fields.sub_title}
                      </ReddyTypography>
                    </Box>
                  ))}
                </ReddyAccordion>
              );
            })}
          </Box>
        ) : (
          <Box className="sustainablityFutureTabs">
            <TabListComponent paddingleft="0" value={activeTab} onChange={setActiveTab} list={tabList} />
            <div style={{ marginTop: "24px" }}>
              {/* <Box
                sx={{
                  display: "flex",
                  gap: "12px",
                  position: "absolute",
                  top: "-120px",
                  right: "0px",
                  justifyContent: "flex-end",
                  zIndex: 9,
                }}
              >
                <ArrowButton ref={prevRef} direction="left" className="arrowBtn" />
                <ArrowButton ref={nextRef} direction="right" className="arrowBtn" />
              </Box> */}

              {selectedItem && (
                <Grid container spacing={3}>
                  {renderSlides(selectedItem.fields.sf_cards)}
                </Grid>
              )}
            </div>
          </Box>
        )}
      </MotionDescBox>
    </Box>
  );
};

export default SustainableFutureSection;
