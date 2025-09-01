"use client";

import React, { useEffect, useState, useMemo } from "react";
import { Box, Skeleton, InputBase, IconButton, useTheme, useMediaQuery } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { bannerData } from "./Tabs";
import Investorbanner from "../banner";
import ReddyTypography from "@/components/common/ReddyTypography";
import FilterDropdown from "@/components/common/Dropdown/FilterDropdown";
import arrowRight from '@/assets/images/arrow-right-solid.svg';

interface ReportItem {
  id?: string;
  attributes: {
    title?: string;
    field_inventoryfiletype: string;
    changed: string;
    field_academicyear: string;
  };
  relationships?: {
    field_file?: {
      data?: {
        id: string;
        type: string;
      };
    };
  };
  fileUrl?: string;
}

type AnnualReportsTabsListProps = {
  data: {
    fields: {
      banner: {
        fields: bannerData;
      }[];
    };
  }[];
};

const AnnualReportsTabsList = ({ data }: AnnualReportsTabsListProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [annualReports, setAnnualReports] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [yearFilter, setYearFilter] = useState<string>("All");

  useEffect(() => {
    const fetchAnnualReports = async () => {
      try {
        const response = await fetch(
          `/api/server-api-call?apiEndpoint=${encodeURIComponent("/jsonapi/node/investorreports?include=field_file")}`,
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
          const fileId = report.relationships?.field_file?.data?.id;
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

  const academicYears = useMemo(() => {
    const years = Array.from(
      new Set(
        annualReports
          .map((r) => r.attributes.field_academicyear?.trim())
          .filter(Boolean)
      )
    );
    return [...years.sort((a, b) => {
      const aStart = parseInt(a.split('-')[0]);
      const bStart = parseInt(b.split('-')[0]);
      return bStart - aStart;
    })];
  }, [annualReports]);

  useEffect(() => {
    if (annualReports.length === 0) return;

    const sortedYears = Array.from(
      new Set(annualReports.map(r => r.attributes.field_academicyear?.trim()).filter(Boolean))
    ).sort((a, b) => {
      const aStart = parseInt(a.split('-')[0]);
      const bStart = parseInt(b.split('-')[0]);
      return bStart - aStart;
    });

    if (sortedYears.length > 0) {
      setYearFilter(sortedYears[0]); // Set to latest year
    }
  }, [annualReports]);

  const filteredReports = useMemo(() => {
    return annualReports.filter((item) => {
      const titleMatch = item.attributes.title?.toLowerCase().includes(search.toLowerCase()) ?? true;
      const year = item.attributes.field_academicyear?.trim();
      const yearMatch = year === yearFilter;
      return titleMatch && yearMatch;
    });
  }, [annualReports, search, yearFilter]);

  const groupedByType: Record<string, ReportItem[]> = filteredReports.reduce((acc, item) => {
    const type = item.attributes.field_inventoryfiletype || "Uncategorized";
    if (!acc[type]) acc[type] = [];
    acc[type].push(item);
    return acc;
  }, {} as Record<string, ReportItem[]>);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return <Skeleton variant="rectangular" width="100%" height={200} />;
  }

  return (
    <Box sx={{
      maxWidth: "1920px",
      mx: "auto",
      paddingInline: isSmallScreen ? "16px" : "0"
    }}>
      {data?.map((item, key) =>
        item?.fields?.banner?.map((bannerItem, i) => (
          <Investorbanner
            key={`${key}-${i}`}
            image={bannerItem.fields.image}
            eyeborw={bannerItem.fields.eyebrow}
            title={bannerItem.fields.title}
            decription={bannerItem.fields.decription}
            cta={bannerItem.fields.cta}
            paddingZero="0"
          />
        ))
      )}

      <Box display="flex" flexDirection={isSmallScreen ? "column" : "row"} alignItems={isSmallScreen ? "left" : "center"} justifyContent="space-between" pb="64px">
        <ReddyTypography variant="H2">All Reports</ReddyTypography>
        <Box display="flex" alignItems="center" gap={2}>
          <FilterDropdown
            menuOptions={academicYears.map((year) => ({
              label: year,
              value: year
            }))}
            defaultValue={yearFilter}
            onSelect={(value: React.SetStateAction<string>) => setYearFilter(value)}
          />
          <Box
            sx={{
              border: "1px solid #BFBFBF",
              borderRadius: 20,
              display: "flex",
              alignItems: "center",
              width: 300,
              padding: "11px 20px"
            }}
          >
            <InputBase
              placeholder="Search for reports"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              fullWidth
            />
            <IconButton>
              <SearchIcon />
            </IconButton>
          </Box>
        </Box>
      </Box>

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
                style={{ color: "initial", display: "inline-block", minHeight: "130px", height: "100%" }}
              >
                <Box key={index} sx={{ padding: "16px", backgroundColor: "#EAEAEA", borderRadius: "8px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <ReddyTypography sx={{ display: "flex", alignItems: "start", justifyContent: "space-between", paddingRight: "24px" }} variant="B2" fontWeight={700}>{item.attributes.title} <img src={arrowRight.src} alt={item.attributes.title} width="24px" height="24px" /> </ReddyTypography>
                  <ReddyTypography variant="Tg">
                    PDF | {formatDate(item.attributes.changed)}
                  </ReddyTypography>
                </Box>
              </a>
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default AnnualReportsTabsList;