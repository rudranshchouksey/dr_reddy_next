"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Box, Skeleton, useTheme, useMediaQuery } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import arrowRight from '@/assets/images/arrow-right-solid.svg';
import FilterDropdown from "@/components/common/Dropdown/FilterDropdown";

interface ReportItem {
  id?: string;
  attributes: {
    title?: string;
    changed: string;
    field_year_secfillings?: string;
    field_creditratingyear?: string;
    field_year_governance?: string;
  };
  fileUrl?: string;
}

const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const DocumentListing = () => {
  const [loading, setLoading] = useState(true);
  const [documents, setDocuments] = useState<{
    annual: ReportItem[];
    credit: ReportItem[];
    governance: ReportItem[];
  }>({ annual: [], credit: [], governance: [] });

  const [selectedYears, setSelectedYears] = useState<{
    annual: string;
    credit: string;
    governance: string;
  }>({ annual: '', credit: '', governance: '' });

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const endpoints = [
      {
        key: "annual",
        api: "/jsonapi/node/moa_and_aoa?include=field_file_moa",
        fileKey: "field_file_moa",
        yearKey: "field_year_secfillings",
      },
      {
        key: "credit",
        api: "/jsonapi/node/creditrating?include=field_creditrating",
        fileKey: "field_creditrating",
        yearKey: "field_creditratingyear",
      },
      {
        key: "governance",
        api: "/jsonapi/node/corporate_governance_reports?include=field_file_governancereports",
        fileKey: "field_file_governancereports",
        yearKey: "field_year_governance",
      },
    ];

    const fetchData = async () => {
      setLoading(true);
      const results: Record<string, ReportItem[]> = {};

      await Promise.all(
        endpoints.map(async ({ key, api, fileKey }) => {
          try {
            const res = await fetch(`/api/server-api-call?apiEndpoint=${encodeURIComponent(api)}`);
            const data = await res.json();
            const entries = data.data || [];
            const included = data.included || [];

            const processed = entries.map((item: { id: string; attributes: ReportItem["attributes"]; relationships?: Record<string, { data: { id: string } }> }) => {
              const fileId = item.relationships?.[fileKey]?.data?.id;
              const file = included.find((f: { id: string; attributes?: { uri?: { url?: string } } }) => f.id === fileId);
              const fileUrl = file?.attributes?.uri?.url || "";
              return {
                id: item.id,
                attributes: item.attributes,
                fileUrl,
              };
            });

            results[key] = processed;
          } catch (e) {
            console.error(`Failed to fetch ${key}:`, e);
            results[key] = [];
          }
        })
      );

      setDocuments(prev => ({
        annual: results.annual ?? prev.annual,
        credit: results.credit ?? prev.credit,
        governance: results.governance ?? prev.governance,
      }));
      setLoading(false);
    };

    fetchData();
  }, []);

  const allYears = useMemo(() => {
    const byType: Record<string, string[]> = {
      annual: Array.from(
        new Set(
          documents.annual.map(item => item.attributes.field_year_secfillings).filter(Boolean)
        )
      ).sort().reverse() as string[],

      credit: Array.from(
        new Set(
          documents.credit.map(item => item.attributes.field_creditratingyear).filter(Boolean)
        )
      ).sort().reverse() as string[],

      governance: Array.from(
        new Set(
          documents.governance.map(item => item.attributes.field_year_governance).filter(Boolean)
        )
      ).sort().reverse() as string[],
    };

    return byType;
  }, [documents]);

  useEffect(() => {
    setSelectedYears({
      annual: allYears.annual?.[0] || '',
      credit: allYears.credit?.[0] || '',
      governance: allYears.governance?.[0] || '',
    });
  }, [allYears]);

  const handleYearChange = (key: keyof typeof selectedYears, year: string) => {
    setSelectedYears((prev) => ({ ...prev, [key]: year }));
  };

  const renderSection = (
    label: keyof typeof documents,
    title: string,
    yearKey: keyof ReportItem["attributes"],
    showFilter: boolean = true
  ) => {
    const items = documents[label] || [];
    const years = allYears[label] || [];
    const selectedYear = selectedYears[label];

    const filtered = showFilter
      ? items.filter((item) => item.attributes[yearKey] === selectedYear)
      : items;

    if (!items.length) return null;

    return (
      <Box sx={{ mb: 8 }}>
        <Box
          display="flex"
          flexDirection={isSmallScreen ? "column" : "row"}
          justifyContent="space-between"
          alignItems={isSmallScreen ? "start" : "center"}
          pb="64px"
        >
          <ReddyTypography variant="H3" sx={{ color: "#6A6A6A" }}>
            {title}
          </ReddyTypography>
          {showFilter && (
            <FilterDropdown
              menuOptions={years.map((y) => ({ label: y, value: y }))}
              defaultValue={selectedYear}
              onSelect={(value) => handleYearChange(label, value)}
            />
          )}
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: isSmallScreen
              ? "repeat(1, 1fr)"
              : "repeat(3, 1fr)",
            gap: 3,
          }}
        >
          {filtered.map((item, index) => (
            <a
              key={item.id ?? index}
              href={`${process.env.NEXT_PUBLIC_BASE_IMAGE_URL?.replace(
                /\/$/,
                ""
              )}/${item.fileUrl?.replace(/^\//, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "initial",
                display: "inline-block",
                minHeight: "130px",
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
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                  variant="B2"
                  fontWeight={700}
                >
                  {item.attributes.title}
                  <img
                    src={arrowRight.src}
                    alt={item.attributes.title}
                    width="24px"
                    height="24px"
                  />
                </ReddyTypography>
                <ReddyTypography variant="Tg">
                  PDF | {formatDate(item.attributes.changed)}
                </ReddyTypography>
              </Box>
            </a>
          ))}
        </Box>
      </Box>
    );
  };

  if (loading) return <Skeleton variant="rectangular" width="100%" height={200} />;

return (
  <Box sx={{ display: "flex", flexDirection: "column", gap: "64px" }}>
    {renderSection("annual", "Miscellaneous Documents", "field_year_secfillings", false)}
    {renderSection("credit", "Credit Rating", "field_creditratingyear", true)}
    {renderSection("governance", "Corporate Governance Reports", "field_year_governance", true)}
  </Box>
);
};

export default DocumentListing;