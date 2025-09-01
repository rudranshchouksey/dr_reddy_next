"use client";

import React, { useEffect, useState } from "react";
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
    field_amalgamationyear: string;
  };
  relationships?: {
    field_flile?: {
      data?: {
        id: string;
      };
    };
  };
  fileUrl?: string;
}

const Amalgamation = () => {
  const [certificates, setCertificates] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [yearFilter, setYearFilter] = useState<string>("All");
  const [yearOptions, setYearOptions] = useState<string[]>(["All"]);


  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    const fetchCertificates = async () => {
      try {

        const endpoint = "/jsonapi/node/amalgamationreports?include=field_flile&page[limit]=1000&sort=field_sequence_order_";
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
          const fileId = report.relationships?.field_flile?.data?.id;
          const file = included.find((f: { id: string }) => f.id === fileId);
          const fileUrl = file?.attributes?.uri?.url || "";
          return { ...report, fileUrl };
        });

        setCertificates(reportsWithFileUrl);

        // ⬇️ Add this block right after setting certificates
        const years = Array.from(
          new Set(reports.map(r => r.attributes.field_amalgamationyear).filter(Boolean))
        );
        const sortedYears = years.sort((a, b) => parseInt(b) - parseInt(a));
        setYearOptions(sortedYears);
        if (sortedYears.length > 0) {
          setYearFilter(sortedYears[0]); // Default to latest
        }

      } catch (error) {
        console.error("Error fetching certificates:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, []);


  // const formatDate = (dateStr: string) => {
  //   return new Date(dateStr).toLocaleDateString("en-GB", {
  //     day: "2-digit",
  //     month: "short",
  //     year: "numeric",
  //   });
  // };

  const filteredCertificates = yearFilter === "All"
    ? certificates
    : certificates.filter(cert => cert.attributes.field_amalgamationyear === yearFilter);
  if (loading) {
    return <Skeleton variant="rectangular" width="100%" height={200} />;
  }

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
          <ReddyTypography variant="H2" sx={{ marginBottom: isSmallScreen ? "32px" : "0" }}>Amalgamation</ReddyTypography>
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
                  sx={{
                    display: "flex",
                    alignItems: "start",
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
                    style={{ marginLeft: "24px" }}
                  />
                </ReddyTypography>
                {/* <ReddyTypography variant="Tg" color="#6a6a6a">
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

export default Amalgamation;