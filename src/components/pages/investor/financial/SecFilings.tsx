"use client";

import React, { useEffect, useState, useMemo } from "react";
import { Box, Skeleton, useTheme, useMediaQuery } from "@mui/material";
import { modalData } from "./Tabs";
import ReddyTypography from "@/components/common/ReddyTypography";
import Button from "@/components/common/Button/Button";
import FilterDropdown from "@/components/common/Dropdown/FilterDropdown";
import arrowRight from '@/assets/images/arrow-right-solid.svg';

interface ReportItem {
  id?: string;
  attributes: {
    title?: string;
    field_inventoryfiletype: string;
    changed: string;
    field_year_secfillings: string;
  };
  relationships?: {
    field_file_secfillings?: {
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
      modal: {
        fields: modalData;
      }[];
    };
  }[];
};

const SecFilings = ({ data }: AnnualReportsTabsListProps) => {
  const [annualReports, setAnnualReports] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [yearFilter, setYearFilter] = useState<string>("All");
  const [hasConsent, setHasConsent] = useState(false);
  const [showSafeHarbour, setShowSafeHarbour] = useState(false);

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    const fetchAnnualReports = async () => {
      try {
        const response = await fetch(
          `/api/server-api-call?apiEndpoint=${encodeURIComponent("/jsonapi/node/sec_filings?include=field_file_secfillings")}`,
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
          const fileId = report.relationships?.field_file_secfillings?.data?.id;
          const fileUrl = fileId ? fileUrlMap.get(fileId) || "" : "";
          return { ...report, fileUrl };
        });

        setAnnualReports(reportsWithFiles);
      } catch (error) {
        console.error("Error fetching SEC filings:", error);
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
          .map((r) => r.attributes.field_year_secfillings?.trim())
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
      new Set(annualReports.map(r => r.attributes.field_year_secfillings?.trim()).filter(Boolean))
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
      const titleMatch = item.attributes.title?.toLowerCase() ?? true;
      const year = item.attributes.field_year_secfillings?.trim();
      const yearMatch = year === yearFilter;
      return titleMatch && yearMatch;
    });
  }, [annualReports, yearFilter]);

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
    <Box>
      {!hasConsent ? (
        <Box>
          <ReddyTypography variant="H2" sx={{ mb: "59px" }}>SEC Filings</ReddyTypography>
          <Box mb="40px">
            <ReddyTypography variant="B2">
              The documents contain forward-looking statements, as defined in the U.S. Private Securities Litigation Reform Act of 1995. We have based these forward-looking statements on our current expectations and projections about future events.
            </ReddyTypography>
            <ReddyTypography variant="B2">
              Such statements involve known and unknown risks, uncertainties and other factors that may cause actual result to differ materially...
            </ReddyTypography>
            <ReddyTypography variant="B2">
              By their nature, these expectations and projections are only estimates and could be materially different from actual results in the future.
            </ReddyTypography>
            <ReddyTypography variant="B2">
              This communication is not an offer to sell or the solicitation of an offer to buy securities.
            </ReddyTypography>
          </Box>
          <Button variant="primary_button" onClick={() => setHasConsent(true)}>
            I Accept these conditions
          </Button>
        </Box>
      ) : (
        <>
          <Box display="flex" flexDirection={isSmallScreen ? "column" : "row"} alignItems={isSmallScreen ? "left" : "center"} justifyContent="space-between" pb="64px">
            <ReddyTypography variant="H2">SEC Filings</ReddyTypography>
            <Box display="flex" alignItems="center" gap={2}>
              <Button
                sx={{ '& span svg': { display: "none" } }}
                variant="link_cta"
                onClick={() => setShowSafeHarbour(!showSafeHarbour)}
              >
                Safe Harbour
              </Button>
              <FilterDropdown
                menuOptions={academicYears.map((year) => ({
                  label: year,
                  value: year
                }))}
                defaultValue={yearFilter}
                onSelect={(value: React.SetStateAction<string>) => setYearFilter(value)}
              />
              {showSafeHarbour && (
                <Box
                  sx={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100vw",
                    height: "100vh",
                    bgcolor: "rgba(0, 0, 0, 0.6)",
                    zIndex: 1300,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "20px",
                  }}
                  onClick={() => setShowSafeHarbour(false)}
                >
                  <Box
                    className="sec_modal"
                    sx={{
                      position: "relative",
                      bgcolor: "#fff",
                      borderRadius: "12px",
                      padding: isSmallScreen ? "16px" : "32px",
                      maxWidth: "600px",
                      maxHeight: "80vh",
                      overflowY: "auto",
                      width: "100%",
                      boxShadow: 24,
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Box
                      component="button"
                      onClick={() => setShowSafeHarbour(false)}
                      sx={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        background: "transparent",
                        border: "none",
                        fontSize: "20px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        lineHeight: "1",
                      }}
                      aria-label="Close"
                    >
                      ×
                    </Box>

                    {data.map((item, key) => (
                      <Box key={key}>
                        <ReddyTypography variant="H3">
                          {item.fields.modal[0].fields.headline}
                        </ReddyTypography>
                        <ReddyTypography variant="B2" sx={{ mt: 1 }}>
                          {item.fields.modal[0].fields.description}
                        </ReddyTypography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              )}
            </Box>
          </Box>

          <Box sx={{
            display: 'grid',
            gridTemplateColumns: isSmallScreen ? "repeat(1, 1fr)" : 'repeat(3, 1fr)',
            gap: 3,
          }}>
            {filteredReports.map((item, index) => (
              <a
                href={item.fileUrl}
                target="_blank"
                key={index}
                rel="noopener noreferrer"
                style={{ color: "initial", display: "inline-block", minHeight: "130px", height: "100%" }}
              >
                <Box key={index} sx={{ padding: "16px", backgroundColor: "#EAEAEA", borderRadius: "8px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <ReddyTypography sx={{ display: "flex", alignItems: "start", justifyContent: "space-between", paddingRight: "24px" }} variant="B2" fontWeight={700}>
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
        </>
      )}
    </Box>
  );
};

export default SecFilings;