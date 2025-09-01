import React from "react";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";

const ShareHolderContacts = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'))
  return (<>
    <Box display="flex" flexDirection={{ xs: "column", lg: "row" }} alignItems={{ xs: "left", lg: "center" }} justifyContent="space-between" pb="60px" mx={{ xs: 2, lg: 0 }}>
      <ReddyTypography variant="H2">{"Shareholders Contacts"}</ReddyTypography>
    </Box>

    <Box display='flex' gap={'40px'} flexDirection={isSmallScreen ? 'column' : "row"} mx={{ xs: 2, lg: 0 }}>
      <Box>
        <ReddyTypography variant="B1" fontWeight={700}>For Institutional Investors & Financial Analysts:</ReddyTypography>
        <ul style={{ paddingLeft: "16px", marginTop: "16px" }}>
          <li>
            <ReddyTypography variant="B2">Richa Periwal</ReddyTypography>
            <ReddyTypography variant="B2">Ph: +040 - 4900 2135</ReddyTypography>
            <ReddyTypography variant="B2">Email: richaperiwal@drreddys.com</ReddyTypography>
          </li>
          <br /><br />
          <li>
            <ReddyTypography variant="B2">Aishwarya Sitharam</ReddyTypography>
            <ReddyTypography variant="B2">Ph: +040 - 4900 2180</ReddyTypography>
            <ReddyTypography variant="B2">Email: aishwaryasitharam@drreddys.com</ReddyTypography>
          </li>
        </ul>
      </Box>
      <Box>
        <ReddyTypography variant="B1" fontWeight={700}>For Retail Investors & Shareholders:</ReddyTypography>
        <ul style={{ paddingLeft: "16px", marginTop: "16px" }}>
          <li>
            <ReddyTypography variant="B2">Secretarial Team</ReddyTypography>
            <ReddyTypography variant="B2">8-2-337, Road No 3,</ReddyTypography>
            <ReddyTypography variant="B2">Banjara Hills,</ReddyTypography>
            <ReddyTypography variant="B2">Hyderabad - 500034.</ReddyTypography>
            <ReddyTypography variant="B2">Telangana.</ReddyTypography>
            <ReddyTypography variant="B2">Ph: +91 040 4900 2222</ReddyTypography>
            <ReddyTypography variant="B2">Fax: +91-040-4900 2999</ReddyTypography>
            <ReddyTypography variant="B2">Email: shares@drreddys.com</ReddyTypography>
          </li>
        </ul>
      </Box>
    </Box>
  </>);
}

export default ShareHolderContacts