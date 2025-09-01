"use client";

import React, { useEffect, useState, useMemo } from "react";
import { Box, Skeleton, useTheme, useMediaQuery } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import arrowRight from '@/assets/images/arrow-right-solid.svg';
import FilterDropdown from "@/components/common/Dropdown/FilterDropdown";

interface ReportItem {
  id?: string;
  attributes: {
    title?: string;
    field_inventoryfiletype: string;
    changed: string;
    field_statutorycommunicationyear: string;
  };
  relationships?: {
    field_file_view?: {
      data?: {
        id: string;
        type: string;
      };
    };
  };
  fileUrl?: string;
}

const Statutory = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [annualReports, setAnnualReports] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState<string>("");

  useEffect(() => {
    const fetchAnnualReports = async () => {
      try {
        const response = await fetch(
          `/api/server-api-call?apiEndpoint=${encodeURIComponent("/jsonapi/node/statutorycommunication?include=field_file_view&fields[node--statutorycommunication]=title,field_inventoryfiletype,changed,field_statutorycommunicationyear,field_file_view&page[limit]=1000&sort=-created")}`,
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
        included.forEach((item: { id: string; type: string; attributes?: { uri?: { url?: string } } }) => {
          if (item.type === "file--file") {
            fileUrlMap.set(item.id, item.attributes?.uri?.url || "");
          }
        });

        const reportsWithFiles = reports.map((report) => {
          const fileId = report.relationships?.field_file_view?.data?.id;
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
          .map((r) => r.attributes?.field_statutorycommunicationyear?.trim())
          .filter((year) => year && year.length > 0)
      )
    );

    return years.sort((a, b) => parseInt(b.split("-")[0]) - parseInt(a.split("-")[0]));
  }, [annualReports]);

  useEffect(() => {
    if (academicYears.length > 0) {
      setSelectedYear(academicYears[0]);
    }
  }, [academicYears]);

  const filteredReports = useMemo(() => {
    return annualReports.filter(
      (r) => r.attributes.field_statutorycommunicationyear?.trim() === selectedYear
    );
  }, [selectedYear, annualReports]);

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


      <Box
        display="flex"
        flexDirection={isSmallScreen ? "column" : "row"}
        alignItems={"center"}
        justifyContent="space-between"
        pb="64px"
      >
        <ReddyTypography variant="H2" sx={{ marginBottom: isSmallScreen ? "32px" : "0" }}>Statutory Communication</ReddyTypography>
        <Box display="flex" alignItems="center" justifyContent="flex-end" gap={2}>
          <FilterDropdown
            menuOptions={academicYears.map((year) => ({ label: year, value: year }))}
            onSelect={setSelectedYear}
            defaultValue={selectedYear}
          />
        </Box>
      </Box>

      {/* Listing */}
      <Box sx={{ mb: "80px" }}>
        <Box>
          {filteredReports.map((item, index) => (
            <Box sx={{ paddingBlock: "16px", borderBottom: "1px solid #EAEAEA" }} key={index}>
              <a
                href={item.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "initial", display: "inline-block", width: "100%", height: "100%" }}
              >
                <Box key={index} sx={{
                  padding: "16px",
                  borderRadius: "8px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
                  ":hover": {
                    backgroundColor: "#FAF7FF",
                  }
                }}>
                  <ReddyTypography sx={{ display: "flex", mb: "8px", alignItems: "center", justifyContent: "space-between" }} variant="B2" fontWeight={700}>
                    {item.attributes.title}
                    <img src={arrowRight.src} alt={item.attributes.title} width="24px" height="24px" />
                  </ReddyTypography>
                  {/* <ReddyTypography variant="Tg">
                    PDF | {formatDate(item.attributes.changed)}
                  </ReddyTypography> */}
                </Box>
              </a>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Statutory;
