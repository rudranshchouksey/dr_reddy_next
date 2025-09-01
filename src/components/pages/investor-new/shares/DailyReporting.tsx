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
    field_date: string;
    field_month_dailyreporting: string;
  };
  relationships?: {
    field_file_dailyreporting?: {
      data?: {
        id: string;
        type: string;
      };
    };
  };
  fileUrl?: string;
}

type IncludedFile = {
  type: string;
  id: string;
  attributes?: {
    uri?: {
      url?: string;
    };
  };
};

const DailyReporting = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [reports, setReports] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedMonth, setSelectedMonth] = useState<string>("");

  // Fetch reports
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await fetch(
          `/api/server-api-call?apiEndpoint=${encodeURIComponent("/jsonapi/node/daily_reporting_to_stock_exchang?include=field_file_dailyreporting&page[limit]=1000&sort=-created")}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            cache: "no-store",
          }
        );

        if (!response.ok) throw new Error("Failed to fetch reports");

        const data = await response.json();
        const rawReports: ReportItem[] = data.data || [];
        const included = data.included || [];

        const fileMap = new Map<string, string>();
        included.forEach((file: IncludedFile) => {
          if (file.type === "file--file") {
            fileMap.set(file.id, file.attributes?.uri?.url || "");
          }
        });

        const enrichedReports = rawReports.map((report) => {
          const fileId = report.relationships?.field_file_dailyreporting?.data?.id;
          const fileUrl = fileId ? fileMap.get(fileId) || "" : "";
          return { ...report, fileUrl };
        });

        setReports(enrichedReports);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  // Extract months and dates from reports
  const { months } = useMemo(() => {
    const monthsSet = new Set<string>();
    const datesMap: Map<string, string> = new Map(); // Map<date, month>

    reports.forEach((r) => {
      const month = r.attributes.field_month_dailyreporting;
      const date = r.attributes.field_date;

      if (month && date) {
        monthsSet.add(month);
        datesMap.set(date, month);
      }
    });

    const monthOrder = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    const sortedMonths = Array.from(monthsSet).sort(
      (a, b) => monthOrder.indexOf(a) - monthOrder.indexOf(b)
    );

    const sortedDates = Array.from(datesMap.entries())
      .sort(
        (a, b) =>
          monthOrder.indexOf(a[1]) - monthOrder.indexOf(b[1]) ||
          new Date(a[0]).getTime() - new Date(b[0]).getTime()
      )
      .map(([date]) => date);

    return { months: sortedMonths, dates: sortedDates };
  }, [reports]);

  // Set default selected filters
  useEffect(() => {
    if (months.length > 0 && !selectedMonth) {
      setSelectedMonth(months[0]);
    }
  }, [months]);

  useEffect(() => {
    if (selectedMonth) {
      const filteredDates = reports
        .filter((r) => r.attributes.field_month_dailyreporting === selectedMonth)
        .map((r) => r.attributes.field_date)
        .sort((a, b) => new Date(b).getTime() - new Date(a).getTime()); // latest first

      if (filteredDates.length > 0) {

        setSelectedDate(filteredDates[0]);
      }
    }
  }, [selectedMonth, reports]);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      return (
        report.attributes.field_date === selectedDate &&
        report.attributes.field_month_dailyreporting === selectedMonth
      );
    });
  }, [reports, selectedDate, selectedMonth]);

  // const formatDate = (dateStr: string) => {
  //   const [day, month, year] = dateStr.split("/");
  //   if (!day || !month || !year) return dateStr;
  //   const date = new Date(`20${year}-${month}-${day}`);
  //   return date.toLocaleDateString("en-GB", {
  //     day: "2-digit",
  //     month: "short",
  //     year: "numeric",
  //   });
  // };

  if (loading) {
    return <Skeleton variant="rectangular" width="100%" height={200} />;
  }

  return (
    <Box sx={{ maxWidth: "1920px", mx: "auto" }}>
      <Box display="flex" flexDirection={isSmallScreen ? "column" : "row"} sx={{ alignItems: isSmallScreen ? "flex-end" : "center" }} justifyContent="space-between" pb="64px">
        <ReddyTypography variant="H2" sx={{ marginBottom: isSmallScreen ? "32px" : "0" }}>Daily Reporting to Stock Exchanges</ReddyTypography>
        <Box display="flex" alignItems="center" justifyContent="flex-end" gap={2}>
          <FilterDropdown
            menuOptions={months.map((m) => ({ label: m, value: m }))}
            defaultValue={selectedMonth}
            onSelect={(val) => setSelectedMonth(val)}
          />

          <FilterDropdown
            menuOptions={reports
              .filter(r => r.attributes.field_month_dailyreporting === selectedMonth)
              .map(r => r.attributes.field_date)
              .sort((a, b) => new Date(b).getTime() - new Date(a).getTime())
              .map(date => ({ label: date, value: date }))
            }
            defaultValue={selectedDate}
            onSelect={(val) => setSelectedDate(val)}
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
            style={{ color: "initial", display: "inline-block", minHeight: "80px", height: "100%" }}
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
              <ReddyTypography variant="B2" fontWeight={700} sx={{ display: "flex", alignItems: "start", justifyContent: "space-between", paddingRight: { xs: 0, lg: "24px" }, gap: { xs: 1, lg: 0 } }}>
                {item.attributes.title}
                <img src={arrowRight.src} alt={item.attributes.title} width="24px" height="24px" />
              </ReddyTypography>
              {/* <ReddyTypography variant="Tg" color="#6a6a6a">PDF | {formatDate(item.attributes.field_date)}</ReddyTypography> */}
            </Box>
          </a>
        ))}
      </Box>
    </Box>
  );
};

export default DailyReporting;
