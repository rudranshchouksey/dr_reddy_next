import React from "react";
import { Box } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";

const InfoToStakeHolders = () => {
  return (
    <Box className="main-wrp" sx={{ px: { sm: 'intial', lg: "0" } }}>
      <Box display="flex" flexDirection={{ xs: "column", lg: "row" }} alignItems={{ xs: "left", lg: "center" }} justifyContent="space-between" pb="60px">
        <ReddyTypography variant="H2">{"Information to Stakeholders"}</ReddyTypography>
      </Box>
      <ReddyTypography variant="B2">We have established several systems and procedures to disseminate relevant information to our stakeholders, including shareholders, analysts, suppliers, customers, employees and the society at large. The primary source of information is our corporate website www.drreddys.com. All official news releases and presentations made to institutional investors and analysts are posted on the website. Our quarterly and annual results are published in widely circulated national newspapers and local dailies. These updates are also released internationally through media and wires. In addition, we also maintain other electronic platforms through which we interface with customers, suppliers, field and non-field employees.</ReddyTypography>
    </Box>
  )
}

export default InfoToStakeHolders