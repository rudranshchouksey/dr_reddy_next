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
    field_creditratingyear: string;
  };
  relationships?: {
    field_creditrating?: {
      data?: {
        id: string;
      };
    };
  };
  fileUrl?: string;
}

const CreditRating = () => {
  const [certificates, setCertificates] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [yearFilter, setYearFilter] = useState<string>("");
  const [yearOptions, setYearOptions] = useState<string[]>([]);

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const endpoint = "/jsonapi/node/creditrating?include=field_creditrating&page[limit]=1000&sort=-created";
        const response = await fetch(`/api/server-api-call?apiEndpoint=${encodeURIComponent(endpoint)}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
        });

        if (!response.ok) throw new Error("Failed to fetch certificates");

        const data = await response.json();
        const reports: ReportItem[] = data.data || [];
        const included = data.included || [];

        const reportsWithFileUrl = reports.map((report) => {
          const fileId = report.relationships?.field_creditrating?.data?.id;
          const file = included.find((f: { id: string }) => f.id === fileId);
          const fileUrl = file?.attributes?.uri?.url || "";
          return { ...report, fileUrl };
        });

        setCertificates(reportsWithFileUrl);

        const years = Array.from(
          new Set(reports.map(r => r.attributes.field_creditratingyear).filter(Boolean))
        );
        const sortedYears = years.sort((a, b) => parseInt(b) - parseInt(a));
        setYearOptions(sortedYears);
        if (sortedYears.length > 0) setYearFilter(sortedYears[0]);

      } catch (error) {
        console.error("Error fetching certificates:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, []);

  const filteredCertificates = useMemo(() => {
    return certificates.filter((item) => item.attributes.field_creditratingyear === yearFilter);
  }, [certificates, yearFilter]);

  // const formatDate = (dateStr: string) => {
  //   return new Date(dateStr).toLocaleDateString("en-GB", {
  //     day: "2-digit",
  //     month: "short",
  //     year: "numeric",
  //   });
  // };

  if (loading) return <Skeleton variant="rectangular" width="100%" height={200} />;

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
          <ReddyTypography variant="H2" sx={{ marginBottom: isSmallScreen ? "32px" : "0" }}>Credit Rating</ReddyTypography>
          <Box display="flex" alignItems="center" justifyContent="flex-end" gap={2}>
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
          {filteredCertificates.map((item, index) => (
            <a
              key={item.id ?? index}
              href={item.fileUrl}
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
                  sx={{ display: "flex", alignItems: "start", justifyContent: "space-between", gap: "16px" }}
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
                {/* <ReddyTypography variant="Tg">
                  PDF | {formatDate(item.attributes.changed)}
                </ReddyTypography> */}
              </Box>
            </a>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default CreditRating;
