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
    field_month: string;
    field_year_governance: string;
  };
  relationships?: {
    field_file_governancereports?: {
      data?: {
        id: string;
        type: string;
      };
    };
  };
  fileUrl?: string;
}

const CorporateReports = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [annualReports, setAnnualReports] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [monthFilter, setMonthFilter] = useState<string>("All");
  const [yearDateFilter, setYearDateFilter] = useState<string>("All");

  useEffect(() => {
    const fetchAnnualReports = async () => {
      try {

        const response = await fetch(
          `/api/server-api-call?apiEndpoint=${encodeURIComponent("/jsonapi/node/corporate_governance_reports?include=field_file_governancereports&page[limit]=1000&sort=-created")}`,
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
          const fileId = report.relationships?.field_file_governancereports?.data?.id;
          const fileUrl = fileId ? fileUrlMap.get(fileId) || "" : "";
          return { ...report, fileUrl };
        });

        // Sort by `changed` descending to get the latest report
        const sorted = [...reportsWithFiles].sort((a, b) =>
          new Date(b.attributes.changed).getTime() - new Date(a.attributes.changed).getTime()
        );

        setAnnualReports(sorted);

        // Set latest values
        if (sorted.length > 0) {
          setMonthFilter(sorted[0].attributes.field_month || "All");
          setYearDateFilter(sorted[0].attributes.field_year_governance || "All");
        }
      } catch (error) {
        console.error("Error fetching annual reports:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnualReports();
  }, []);

  const monthsAndYears = useMemo(() => {
    const monthsSet = new Set<string>();
    const yearsSet = new Set<string>();

    annualReports.forEach((report) => {
      const month = report.attributes.field_month;
      const year = report.attributes.field_year_governance;
      if (month) monthsSet.add(month);
      if (year) yearsSet.add(year);
    });

    return {
      months: ["All", ...Array.from(monthsSet)],
      years: ["All", ...Array.from(yearsSet).sort((a, b) => b.localeCompare(a))],
    };
  }, [annualReports]);

  const filteredReports = useMemo(() => {
    return annualReports.filter((item) => {
      const { field_month, field_year_governance } = item.attributes;
      const monthMatch = monthFilter === "All" || field_month === monthFilter;
      const yearMatch = yearDateFilter === "All" || field_year_governance === yearDateFilter;
      return monthMatch && yearMatch;
    });
  }, [annualReports, monthFilter, yearDateFilter]);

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
        <ReddyTypography variant="H2" sx={{ marginBottom: isSmallScreen ? "32px" : "0"}}>Corporate Governance Reports</ReddyTypography>
        <Box display="flex" alignItems="flex" justifyContent="flex-end" gap={2} width="100%">
          <FilterDropdown
            menuOptions={monthsAndYears.months.map((month) => ({ label: month, value: month }))}
            defaultValue={monthFilter}
            onSelect={(value: string) => setMonthFilter(value)}
          />
          <FilterDropdown
            menuOptions={monthsAndYears.years.map((year) => ({ label: year, value: year }))}
            defaultValue={yearDateFilter}
            onSelect={(value: string) => setYearDateFilter(value)}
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
                <img src={arrowRight.src} alt={item.attributes.title} width="24px" height="24px" style={{ marginLeft : "24px"}}/>
              </ReddyTypography>
              {/* <ReddyTypography variant="Tg" color="#6a6a6a">PDF | {formatDate(item.attributes.changed)}</ReddyTypography> */}
            </Box>
          </a>
        ))}
      </Box>
    </Box>
  );
};

export default CorporateReports;
