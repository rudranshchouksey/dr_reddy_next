import React from "react";
import { Box } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import { modalData } from "./Tabs";

type AnnualReportsTabsListProps = {
  data: {
    fields: {
      modal: {
        fields: modalData;
      }[];
    };
  }[];
};

const InfoToStake = ({ data }: AnnualReportsTabsListProps) => {
  return (
    <Box>
      {
        data.map((item, key) => (
          <Box key={key}>
            <ReddyTypography sx={{ mb: "40px" }} variant="H2">{item.fields.modal[0].fields.headline}</ReddyTypography>
            <ReddyTypography variant="B2">{item.fields.modal[0].fields.description}</ReddyTypography>
          </Box>
        ))
      }
    </Box>
  )
}

export default InfoToStake