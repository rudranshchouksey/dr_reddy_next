"use client";

import React, { useEffect, useState } from "react";
import { Box, Skeleton, useTheme, useMediaQuery } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import arrowRight from '@/assets/images/arrow-right-solid.svg';
import DailyReporting from "./DailyReporting";

interface ReportItem {
  id?: string;
  attributes: {
    title?: string;
    field_buybacktype: string;
    changed: string;
  };
  relationships?: {
    field_file_buyback?: {
      data?: {
        id: string;
        type: string;
      };
    };
  };
  fileUrl?: string;
}


const Buyback = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [annualReports, setAnnualReports] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnualReports = async () => {
      try {
        const response = await fetch(
          `/api/server-api-call?apiEndpoint=${encodeURIComponent("/jsonapi/node/buyback?include=field_file_buyback&page[limit]=1000&sort=-created")}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            cache: "no-store",
          }
        );

        if (!response.ok) throw new Error("Failed to fetch reports");

        const data = await response.json();
        const reports: ReportItem[] = data.data || [];
        const included = data.included || [];

        // Map file IDs to URLs
        const fileUrlMap = new Map<string, string>();
        included.forEach((file: { id: string; type: string; attributes?: { uri?: { url?: string } } }) => {
          if (file.type === "file--file") {
            fileUrlMap.set(file.id, file.attributes?.uri?.url || "");
          }
        });

        const reportsWithFiles = reports.map((report) => {
          const fileId = report.relationships?.field_file_buyback?.data?.id;
          const fileUrl = fileId ? fileUrlMap.get(fileId) || "" : "";
          return { ...report, fileUrl };
        });

        setAnnualReports(reportsWithFiles);
      } catch (error) {
        console.error("Error fetching annual reports:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnualReports();
  }, []);


  const groupedByType: Record<string, ReportItem[]> = annualReports.reduce((acc, item) => {
    const type = item.attributes.field_buybacktype || "Uncategorized";
    if (!acc[type]) acc[type] = [];
    acc[type].push(item);
    return acc;
  }, {} as Record<string, ReportItem[]>);

  // const formatDate = (dateStr: string) => {
  //   return new Date(dateStr).toLocaleDateString("en-GB", {
  //     day: "2-digit",
  //     month: "short",
  //     year: "numeric",
  //   });
  // };

  if (loading) {
    return <Skeleton variant="rectangular" width="100%" height={200} />;
  }

  return (
    <Box sx={{
      maxWidth: "1920px",
      mx: "auto",
      paddingInline: isSmallScreen ? "16px" : "0"
    }}>

      {/* Listing */}
      {Object.entries(groupedByType).map(([type, items]) => (
        <Box key={type} sx={{ mb: "80px" }}>
          <ReddyTypography variant="H3" sx={{ mb: "40px", fontWeight: "450", color: "#6A6A6A" }}>{type}</ReddyTypography>
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: isSmallScreen ? "repeat(1, 1fr)" : 'repeat(3, 1fr)',
            gap: 3,
          }}>
            {items.map((item, index) => (
              <a
                href={item.fileUrl}
                target="_blank"
                key={index}
                rel="noopener noreferrer"
                style={{ color: "initial", display: "inline-block", minHeight: "80px", height: "100%" }}
              >
                <Box key={index} sx={{ padding: "16px", backgroundColor: "#EAEAEA", borderRadius: "8px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <ReddyTypography sx={{ display: "flex", alignItems: "start", justifyContent: "space-between" }} variant="B2" fontWeight={700}>{item.attributes.title} <img src={arrowRight.src} alt={item.attributes.title} width="24px" height="24px" style={{ marginLeft: "24px"}}/> </ReddyTypography>
                  {/* <ReddyTypography variant="Tg" color="#6a6a6a">
                    PDF | {formatDate(item.attributes.changed)}
                  </ReddyTypography> */}
                </Box>
              </a>
            ))}
          </Box>
        </Box>
      ))}

      <DailyReporting />
    </Box>
  );
};

export default Buyback;