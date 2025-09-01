"use client";

import React, { useEffect, useState } from "react";
import { Box, Skeleton, useTheme, useMediaQuery } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import arrowRight from '@/assets/images/arrow-right-solid.svg';
import FilterDropdown from "@/components/common/Dropdown/FilterDropdown";

interface ReportItem {
  id: string;
  attributes: {
    title: string;
    changed: string;
    [key: string]: string | number | boolean | null | undefined;
  };
  fileUrl: string;
}

const API_CONFIG = [
  {
    label: "Environment",
    nodeEndpoint: "/jsonapi/node/governanceearningscall?include=field_file_governance",
    relationshipKey: "field_file_governance",
    yearField: "field_year",
  },
  {
    label: "Sustainability",
    nodeEndpoint: "/jsonapi/node/governanceearningscall?include=field_file_governance",
    relationshipKey: "field_file_governance",
    yearField: "field_year",
  },
  {
    label: "Governance",
    nodeEndpoint: "/jsonapi/node/governanceearningscall?include=field_file_governance",
    relationshipKey: "field_file_governance",
    yearField: "field_year",
  },
];

const formatDate = (dateStr: string) =>
  new Date(dateStr).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const fetchReportsWithFiles = async (endpoint: string, relationshipKey: string): Promise<ReportItem[]> => {
  try {
    const res = await fetch(`/api/server-api-call?apiEndpoint=${encodeURIComponent(endpoint)}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });

    const data = await res.json();
    const reports = data.data || [];
    const included = data.included || [];

    const fileMap = new Map();
    included.forEach((file: { id: string; type: string; attributes?: { uri?: { url?: string } } }) => {
      if (file.type === "file--file") {
        fileMap.set(file.id, file.attributes?.uri?.url || "");
      }
    });

    return reports.map((item: { id: string; attributes: { [key: string]: string }; relationships?: { [key: string]: { data: { id: string } } } }) => {
      const fileId = item.relationships?.[relationshipKey]?.data?.id;
      const fileUrl = fileId ? fileMap.get(fileId) || "" : "";
      return {
        id: item.id,
        attributes: item.attributes,
        fileUrl,
      };
    });
  } catch (err) {
    console.error("Failed fetching reports:", err);
    return [];
  }
};

const PoliciesListing = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));
  const [reportData, setReportData] = useState<Record<string, ReportItem[]>>({});
  const [yearFilters, setYearFilters] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      const results: Record<string, ReportItem[]> = {};
      const yearsByLabel: Record<string, string> = {};

      for (const { label, nodeEndpoint, relationshipKey, yearField } of API_CONFIG) {
        const reports = await fetchReportsWithFiles(nodeEndpoint, relationshipKey);
        const sorted = [...new Set(reports.map(r => String(r.attributes[yearField])).filter(Boolean))].sort((a, b) => b.localeCompare(a));
        results[label] = reports;
        yearsByLabel[label] = typeof sorted[0] === "string" ? sorted[0] : "";
      }

      setReportData(results);
      setYearFilters(yearsByLabel);
      setLoading(false);
    };

    loadData();
  }, []);

  const handleYearChange = (label: string, value: string) => {
    setYearFilters(prev => ({ ...prev, [label]: value }));
  };

  const renderCards = (data: ReportItem[]) => (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: isSmallScreen ? "repeat(1, 1fr)" : 'repeat(3, 1fr)',
        gap: 3,
      }}
    >
      {data.map((item, index) => (
        <a
          key={index}
          href={item.fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "initial", display: "inline-block", minHeight: "130px", height: "100%" }}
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
            <ReddyTypography sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} variant="B2" fontWeight={700}>
              {item.attributes.title}
              <img src={arrowRight.src} alt={item.attributes.title} width="24px" height="24px" />
            </ReddyTypography>
            <ReddyTypography variant="Tg">
              PDF | {formatDate(item.attributes.changed)}
            </ReddyTypography>
          </Box>
        </a>
      ))}
    </Box>
  );

  if (loading) return <Skeleton variant="rectangular" width="100%" height={200} />;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "100px" }}>
      {API_CONFIG.map(({ label, yearField }) => {
        const reports = reportData[label] || [];
        const years = [...new Set(reports.map(r => String(r.attributes[yearField])).filter(Boolean))].sort((a, b) => b.localeCompare(a));
        const selectedYear = yearFilters[label];
        const filtered = reports.filter(r => r.attributes[yearField] === selectedYear);

        return (
          <Box key={label}>
            <Box display="flex" justifyContent="space-between" pb="64px" flexDirection={isSmallScreen ? "column" : "row"}>
              <ReddyTypography variant="H3" sx={{ color: "#6A6A6A" }}>{label}</ReddyTypography>
              <FilterDropdown
                menuOptions={(years as string[]).map(y => ({ label: y, value: y }))}
                defaultValue={selectedYear}
                onSelect={(value) => handleYearChange(label, value)}
              />
            </Box>
            {renderCards(filtered)}
          </Box>
        );
      })}
    </Box>
  );
};

export default PoliciesListing;