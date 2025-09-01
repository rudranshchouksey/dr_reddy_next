"use client";

import React, { useEffect, useState, useMemo } from "react";
import { Box, Skeleton, useTheme, useMediaQuery } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import FilterDropdown from "@/components/common/Dropdown/FilterDropdown";
import arrowRight from '@/assets/images/arrow-right-solid.svg';

interface ReportItem {
  id?: string;
  attributes: {
    title?: string;
    changed: string;
    field_year: string;
  };
  relationships?: {
    field_file_governance?: {
      data?: {
        id: string;
        type: string;
      };
    };
  };
  fileUrl?: string;
}

const PoliciesAndDocument = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [annualReports, setAnnualReports] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [yearFilter, setYearFilter] = useState<string>("All");

  useEffect(() => {
    const fetchAnnualReports = async () => {
      try {
        const response = await fetch(
          `/api/server-api-call?apiEndpoint=${encodeURIComponent("/jsonapi/node/governanceearningscall?include=field_file_governance&page[limit]=1000&sort=-created")}`,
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

        const fileUrlMap = new Map<string, string>();
        included.forEach((file: { id: string; type: string; attributes?: { uri?: { url?: string } } }) => {
          if (file.type === "file--file") {
            fileUrlMap.set(file.id, file.attributes?.uri?.url || "");
          }
        });

        const reportsWithFiles = reports.map((report) => {
          const fileId = report.relationships?.field_file_governance?.data?.id;
          const fileUrl = fileId ? fileUrlMap.get(fileId) || "" : "";
          return { ...report, fileUrl };
        });

        setAnnualReports(reportsWithFiles);
        // Set latest year as default filter
        const allYears = reportsWithFiles
          .map((r) => r.attributes.field_year)
          .filter(Boolean)
          .sort((a, b) => parseInt(b) - parseInt(a));

        if (allYears.length && yearFilter === "All") {
          setYearFilter(allYears[0]);
        }
      } catch (error) {
        console.error("Error fetching annual reports:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnualReports();
  }, []);

  const yearOptions = useMemo(() => {
    const yearsSet = new Set<string>();
    annualReports.forEach((report) => {
      if (report.attributes.field_year) {
        yearsSet.add(report.attributes.field_year);
      }
    });

    return ["All", ...Array.from(yearsSet).sort((a, b) => parseInt(b) - parseInt(a))];
  }, [annualReports]);

  const filteredReports = useMemo(() => {
    return annualReports.filter((item) => {
      const reportYear = item.attributes.field_year;
      return yearFilter === "All" || reportYear === yearFilter;
    });
  }, [annualReports, yearFilter]);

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
    <Box sx={{ maxWidth: "1920px", mx: "auto", paddingInline: isSmallScreen ? "16px" : "0" }}>
      <Box display="flex" flexDirection={isSmallScreen ? "column" : "row"} alignItems="start" justifyContent="space-between" pb="64px">
        <ReddyTypography variant="H2" sx={{ marginBottom: isSmallScreen ? "32px" : "0" }}>Policies And Documents</ReddyTypography>
        <Box display="flex" alignItems="flex" justifyContent="flex-end" gap={2} width="100%">
          <FilterDropdown
            menuOptions={yearOptions.map((year) => ({ label: year, value: year }))}
            defaultValue={yearFilter}
            onSelect={(value: string) => setYearFilter(value)}
          />
        </Box>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: isSmallScreen ? "repeat(1, 1fr)" : "repeat(3, 1fr)",
          gap: 3,
        }}
      >
        {filteredReports.map((item, index) => (
          <a
            href={item.fileUrl}
            target="_blank"
            key={index}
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
                {item.attributes.title}
                <img src={arrowRight.src} alt={item.attributes.title} width="24px" height="24px" style={{ marginLeft: "24px" }} />
              </ReddyTypography>
              {/* <ReddyTypography variant="Tg" color="#6a6a6a">PDF | {formatDate(item.attributes.changed)}</ReddyTypography> */}
            </Box>
          </a>
        ))}
      </Box>
    </Box>
  );
};

export default PoliciesAndDocument;
