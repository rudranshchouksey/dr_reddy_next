/* eslint-disable @next/next/no-img-element */
'use client';

import ReddyTypography from "@/components/common/ReddyTypography";
import { Box, useTheme, useMediaQuery, Skeleton } from "@mui/material";
import React, { useEffect, useState } from "react";

export type PatientPrograms = {
  title: string,
  field_thumbnail_image: string,
  field_description: string
}

const PatientPrograms = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'))
  const [programsData, setprogramsData] = useState<PatientPrograms[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/server-api-call?apiEndpoint=${"/api/patients-program-articles"}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
        })

        if (!res.ok) throw new Error("Failed to fetch navigation data");
        const rawData = await res.json();
        console.log(rawData.data)
        setprogramsData(rawData.data)
      } catch (err) {
        console.error("Navigation fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData()
  }, [])

  return (
    <Box sx={{ maxWidth: "1920px", mx: "auto", px: isSmallScreen ? "16px" : "40px", my: isSmallScreen ? "95px" : "150px" }}>
      {isLoading && (
        <Skeleton variant="rectangular" width="100%" height="100%" sx={{ minHeight: "500px", borderRadius: "8px" }} />
      )}

      <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 7, lg: 4 } }}>
        {programsData.map((item, key) => (
          <Box sx={{ display: "flex", flexDirection: isSmallScreen ? "column" : "row", gap: "32px", width: "100%", alignItems: isSmallScreen ? "left" : "center" }} key={key}>
            <Box sx={{ borderRadius: "8px", height: isSmallScreen ? "248px" : "240px", width: isSmallScreen ? "100%" : "324px", flexShrink: 0, overflow: "hidden" }}>
              <img
                src={item.field_thumbnail_image}
                alt={item.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </Box>
            <Box sx={{ maxWidth: "800px" }}>
              <ReddyTypography variant="B1" fontWeight={700} color="#3f3f3f" sx={{ mb: '8px' }}>{item.title}</ReddyTypography>
              <ReddyTypography variant="B2" color="#6a6a6a">{item.field_description}</ReddyTypography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box >
  )
}

export default PatientPrograms;