import React from "react";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import { modalData, cards } from "./Tabs";
import arrowRight from '@/assets/images/arrow-right-solid.svg';

type AnnualReportsTabsListProps = {
  data: {
    type: string;
    fields: {
      modal?: {
        fields: modalData;
      }[];
      cards?: {
        fields: cards;
      }[]; // This matches your new data
    };
  }[];
};

const Ombudperson = ({ data }: AnnualReportsTabsListProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));

  const modalBlock = data.find(item => item.type === "modal");
  const cardBlock = data.find(item => item.type === "cards");

  const modalList = modalBlock?.fields.modal || [];
  const cardList = cardBlock?.fields.cards || [];

  return (
    <Box>
      {/* Modal content */}
      {modalList.map((item, key) => (
        <Box key={key} sx={{ mb: 4 }}>
          <ReddyTypography sx={{ mb: "24px" }} variant="H2">
            {item.fields.headline}
          </ReddyTypography>
          <ReddyTypography variant="B2">
            {item.fields.description}
          </ReddyTypography>
        </Box>
      ))}

      {/* Cards list */}
      <Box
        sx={{
          display: "flex",
          gap: "32px",
          flexDirection: isSmallScreen ? "column" : "row",
          flexWrap: "wrap",
          mt: 4,
        }}
      >
        {cardList.map((cardItem, idx) => (
          <Box
            key={idx}
            component="a"
            href={cardItem.fields.file_link}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              padding: "16px",
              backgroundColor: "#EAEAEA",
              borderRadius: "8px",
              textDecoration: "none",
              color: "inherit",
              width: isSmallScreen ? "100%" : "438px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <ReddyTypography
              sx={{
                display: "flex",
                mb: "16px",
                alignItems: "center",
                justifyContent: "space-between",
              }}
              variant="B2"
              fontWeight={700}
            >
              {cardItem.fields.headline}
              <img
                src={arrowRight.src}
                alt={cardItem.fields.headline}
                width="24px"
                height="24px"
              />
            </ReddyTypography>
            <Box>
              {cardItem.fields.date && <>{cardItem.fields.date} | </>}
              {cardItem.fields.type}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Ombudperson;
