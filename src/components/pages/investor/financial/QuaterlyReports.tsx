"use client";

import React, { useEffect, useState, useMemo } from "react";
import { Box, Skeleton, InputBase, IconButton, useTheme, useMediaQuery } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ReddyTypography from "@/components/common/ReddyTypography";
import FilterDropdown from "@/components/common/Dropdown/FilterDropdown";
import ReddyAccordion from "@/components/common/accordion";
import arrowRight from '@/assets/images/arrow-right-solid.svg';
import { AddIcon, RemoveIcon } from "@/assets/images/svg/icons";

interface ReportItem {
  id?: string;
  attributes: {
    title?: string;
    changed: string;
    field_year_quaterly: string;
  };
  relationships?: {
    field_file_quarterly?: {
      data?: {
        id: string;
        type: string;
      };
    };
  };
  fileUrl?: string;
}

const QuaterlyReportsTabsList = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [annualReports, setAnnualReports] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [yearFilter, setYearFilter] = useState<string>("All");

  const handleAccordionToggle = (index: number) => {
    setExpandedIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  useEffect(() => {
    const fetchAnnualReports = async () => {
      try {
        const response = await fetch(
          `/api/server-api-call?apiEndpoint=${encodeURIComponent("/jsonapi/node/quarterly_reports?include=field_file_quarterly")}`,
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
          const fileId = report.relationships?.field_file_quarterly?.data?.id;
          const fileUrl = fileId ? fileUrlMap.get(fileId) || "" : "";
          return { ...report, fileUrl };
        });

        setAnnualReports(reportsWithFiles);
      } catch (error) {
        console.error("Error fetching quarterly reports:", error);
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
          .map((r) => r.attributes.field_year_quaterly?.trim())
          .filter(Boolean)
      )
    );
    return [...years.sort((a, b) => {
      const aStart = parseInt(a.split('-')[0]);
      const bStart = parseInt(b.split('-')[0]);
      return bStart - aStart;
    })];
  }, [annualReports]);

  const filteredReports = useMemo(() => {
    return annualReports.filter((item) => {
      const titleMatch = item.attributes.title?.toLowerCase().includes(search.toLowerCase()) ?? true;
      const year = item.attributes.field_year_quaterly?.trim();
      const yearMatch = yearFilter === "All" || year === yearFilter;
      return titleMatch && yearMatch;
    });
  }, [annualReports, search, yearFilter]);

  const groupedByType: Record<string, ReportItem[]> = filteredReports.reduce((acc, item) => {
    const title = item.attributes.title || "";
    const fallbackQuarter = item.attributes.field_year_quaterly?.trim() || "Uncategorized";

    const quarterMatch = title.match(/Q[1-4]/i);
    const quarter = quarterMatch ? quarterMatch[0].toUpperCase() : fallbackQuarter;

    const fyMatch = title.match(/FY\s?(\d{2,4})/i);
    let yearRange = fallbackQuarter;

    if (fyMatch) {
      const fyVal = parseInt(fyMatch[1]);
      const startYear = fyVal < 100 ? 2000 + fyVal : fyVal;
      const endYear = startYear + 1;
      yearRange = `${startYear} - ${endYear}`;
    }

    const type = `${quarter} ${yearRange}`;
    if (!acc[type]) acc[type] = [];
    acc[type].push(item);
    return acc;
  }, {} as Record<string, ReportItem[]>);

  useEffect(() => {
    if (annualReports.length === 0) return;

    const sortedYears = Array.from(
      new Set(annualReports.map(r => r.attributes.field_year_quaterly?.trim()).filter(Boolean))
    ).sort((a, b) => {
      const aStart = parseInt(a.split('-')[0]);
      const bStart = parseInt(b.split('-')[0]);
      return bStart - aStart;
    });

    if (sortedYears.length > 0) {
      setYearFilter(sortedYears[0]); // Set to latest year
    }
  }, [annualReports]);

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
      <Box display="flex" flexDirection={isSmallScreen ? "column" : "row"} alignItems={isSmallScreen ? "left" : "center"} justifyContent="space-between" pb="64px">
        <ReddyTypography variant="H2">Quarterly Reports</ReddyTypography>
        <Box display="flex" alignItems="center" gap={2}>
          <FilterDropdown
            menuOptions={academicYears.map((year) => ({
              label: year,
              value: year,
            }))}
            defaultValue={yearFilter}
            onSelect={(value) => setYearFilter(value)}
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

      <Box sx={{ 
       }}>
      {Object.entries(groupedByType).map(([type, items], index) => {
        const isItemExpanded = expandedIndex === index;
        return (
          <ReddyAccordion
            key={type}
            title={type}
            index={index}
            expanded={isItemExpanded}
            expandIcon={isItemExpanded ? <RemoveIcon fillColor="#6A6A6A" /> : <AddIcon fillColor="#6A6A6A" />}
            direction="down"
            onChange={() => handleAccordionToggle(index)}
            style={{ padding: "32px", border: "1px solid #EAEAEA", borderRadius: "8px", marginBottom: "16px !important" }}
          >
            <Box sx={{
              display: 'grid',
              gridTemplateColumns: isSmallScreen ? "repeat(1, 1fr)" : 'repeat(3, 1fr)',
              gap: 3,
            }}>
              {items.map((item, i) => (
                <a
                  href={item.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "initial", display: "inline-block", minHeight: "130px", height: "100%" }}
                  key={i}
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
          </ReddyAccordion>
        );
      })}
      </Box>
    </Box>
  );
};

export default QuaterlyReportsTabsList;