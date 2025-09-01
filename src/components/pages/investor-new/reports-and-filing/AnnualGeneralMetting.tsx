"use client";

import React from "react";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import arrowRight from '@/assets/images/arrow-right-solid.svg';


const AnnualGeneralMeeting = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "100px", px: isSmallScreen ? "auto" : "0" }} className="main-wrp">
      <Box>
        <Box
          display="flex"
          flexDirection={isSmallScreen ? "column" : "row"}
          alignItems={isSmallScreen ? "left" : "center"}
          justifyContent="space-between"
          pb="64px"
        >
          <ReddyTypography variant="H2" sx={{ marginBottom: isSmallScreen ? "32px" : "0" }}>41st Annual General Meeting</ReddyTypography>

        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: isSmallScreen ? "repeat(1, 1fr)" : "repeat(3, 1fr)",
            gap: 3,
          }}
        >
            <a
              href="https://www.drreddys.com/cms/cms/sites/default/files/2025-07/41st_AGM_FY2025.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "initial",
                display: "inline-block",
                minHeight: "80px",
                height: "100%",
              }}
            >
              <Box
                sx={{
                  padding: "16px",
                  backgroundColor: "#EAEAEA",
                  borderRadius: "8px",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <ReddyTypography
                  sx={{
                    display: "flex",
                    alignItems: "start",
                    justifyContent: "space-between",
                  }}
                  variant="B2"
                  fontWeight={700}
                >
                  Notice of 41st Annual General Meeting
                  <img
                    src={arrowRight.src}
                    alt="Notice of 41st Annual General Meeting"
                    width="24px"
                    height="24px"
                    style={{ marginLeft: "24px" }}
                  />
                </ReddyTypography>
                {/* <ReddyTypography variant="Tg" color="#6a6a6a">
                  PDF
                </ReddyTypography> */}
              </Box>
            </a>
        </Box>
      </Box>
    </Box>
  );
};

export default AnnualGeneralMeeting;