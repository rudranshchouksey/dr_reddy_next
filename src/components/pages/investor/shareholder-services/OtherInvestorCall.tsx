"use client";

import React, { useEffect, useState } from "react";
import { Box, Skeleton, useTheme, useMediaQuery } from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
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
      links: {
        related: {
          href: string;
        };
      };
    };
  };
  fileUrl?: string;
}

const OtherInvestorCalls = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [annualReports, setAnnualReports] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);

  const getFileUrl = async (fileLink?: string): Promise<string> => {
    if (!fileLink) return "";
    try {
      const res = await fetch(`/api/server-api-call?apiEndpoint=${encodeURIComponent(fileLink)}`);
      const json = await res.json();
      return json?.data?.attributes?.uri?.url || "";
    } catch (err) {
      console.error("Error fetching file:", fileLink, err);
      return "";
    }
  };

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await fetch(
          `/api/server-api-call?apiEndpoint=${encodeURIComponent("/jsonapi/node/investordayreports")}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            cache: "no-store",
          }
        );

        if (!res.ok) throw new Error("Failed to fetch reports");

        const json = await res.json();
        const reports: ReportItem[] = json.data || [];

        const enrichedReports = await Promise.all(
          reports.map(async (report) => {
            const fileLink = report.relationships?.field_file?.links?.related?.href;
            const fileUrl = await getFileUrl(fileLink);
            return { ...report, fileUrl };
          })
        );

        setAnnualReports(enrichedReports);
      } catch (err) {
        console.error("Error loading investor calls:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  if (loading) {
    return <Skeleton variant="rectangular" width="100%" height={200} />;
  }

  return (
    <Box sx={{ maxWidth: "1920px", mx: "auto", px: isSmallScreen ? 2 : 0 }}>
      <Box sx={{ mb: 10 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: isSmallScreen ? "1fr" : "repeat(3, 1fr)",
            gap: 3,
          }}
        >
          {annualReports.map((item, index) => {
            const fileUrl = item.fileUrl
              ? `${process.env.NEXT_PUBLIC_BASE_IMAGE_URL?.replace(/\/$/, "")}/${item.fileUrl.replace(/^\//, "")}`
              : "#";

            return (
              <a
                key={index}
                href={fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "initial", display: "inline-block", minHeight: "130px", height: "100%" }}
              >
                <Box
                  sx={{
                    p: 2,
                    backgroundColor: "#EAEAEA",
                    borderRadius: "8px",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    ":hover": { backgroundColor: "#FAF7FF" },
                  }}
                >
                  <ReddyTypography
                    variant="B2"
                    fontWeight={700}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      pr: 3,
                    }}
                  >
                    {item.attributes.title}
                    <img src={arrowRight.src} alt="Arrow" width="24" height="24" />
                  </ReddyTypography>
                  <ReddyTypography variant="Tg">
                    PDF | {formatDate(item.attributes.changed)}
                  </ReddyTypography>
                </Box>
              </a>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};

export default OtherInvestorCalls;