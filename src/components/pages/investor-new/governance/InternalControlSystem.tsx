import React from "react";
import { Box } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";

const InternalControlSystem = () => {
  return (
    <Box className="main-wrp" sx={{ px: { sm: 'intial', lg: "0" } }}>
      <Box display="flex" flexDirection={{ xs: "column", lg: "row" }} alignItems={{ xs: "left", lg: "center" }} justifyContent="space-between" pb="60px">
        <ReddyTypography variant="H2">{"Internal Control Systems"}</ReddyTypography>
      </Box>

      <ReddyTypography variant="B2">
        Dr. Reddy's has robust internal systems and processes in place for the smooth conduct of our businesses. Our internal control systems are regularly checked by both external and internal auditors, who have access to all records and information about our company. The Board and the management review the findings and recommendations of the auditors and take corrective actions wherever necessary.We have appointed S R Batliboi & Associates as independent auditors for financials under Indian GAAP (Generally Accepted Accounting Principles) and the International Financial Reporting Standards (IFRS). We also maintain a system of internal controls designed to provide reasonable assurance regarding the effectiveness and efficiency of operations, the adequacy of safeguards for assets, the reliability of financial and non-financial reporting, and compliance with applicable laws and regulations.Dr. Reddy’s is the first manufacturing company in India, and one of the first in Asia, to be Sarbanes-Oxley certified on June 1 2006
      </ReddyTypography>
    </Box>
  )
}

export default InternalControlSystem