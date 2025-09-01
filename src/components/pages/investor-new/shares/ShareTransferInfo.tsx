import React from "react";
import { Box } from "@mui/system";
import ReddyTypography from "@/components/common/ReddyTypography";

const ShareTransferInfo = () => {
  return (<>
    <Box display="flex" flexDirection={{ xs: "column", lg: "row" }} alignItems={{ xs: "left", lg: "center" }} justifyContent="space-between" pb="60px" mx={{ xs: 2, lg: 0 }}>
      <ReddyTypography variant="H2">{"Share Transfer Information"}</ReddyTypography>
    </Box>

    <Box display='flex' gap='128px' alignItems='start' flexWrap='wrap' mx={{ xs: 2, lg: 0 }}>
      <Box>
        <ReddyTypography variant="B1" fontWeight={700}>Share Transfer Agent</ReddyTypography>
        <Box mt={3} lineHeight={1.5}>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>Bigshare Services Pvt. Ltd.</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>306, Right Wing,</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>Amrutha Ville,</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>Opp. Yashoda Hospital,</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>Rajbhavan Road,</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>Hyderabad – 500 082</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>Contact Person:</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>Mr. S D Prabhakar</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>Tel: +91 (40) 23374967</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>Fax: +91 (40) 23370295</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>Email: bsshyd@bigshareonline.com</ReddyTypography>
        </Box>
      </Box>
      <Box>
        <ReddyTypography variant="B1" fontWeight={700}>Depositary for ADS</ReddyTypography>
        <Box mt={3} lineHeight={1.5}>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>JP Morgan Chase Bank NA</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>383 Madison Avenue, Floor</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>11 New York, New York 10179</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>United States of America</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>Toll free number: Phone: +1 800 990 1135</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>Hearing impaired: Phone: +1 866 700 1652</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>Outside the U.S.: Phone: +1 651 453 2128</ReddyTypography>
          <ReddyTypography variant="B2" sx={{ mb: 1 }}>Email: stockTransfer@equiniti.com</ReddyTypography>
        </Box>
      </Box>
    </Box>
  </>);
}

export default ShareTransferInfo