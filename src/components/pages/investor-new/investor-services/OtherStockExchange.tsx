"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Skeleton,
  useTheme,
  useMediaQuery,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import Button from "@/components/common/Button/Button";
import FilterDropdown from "@/components/common/Dropdown/FilterDropdown";

interface StockExchangeEntry {
  title: string;
  date: string;
  file: string;
  month: string; // Display format
  normalizedMonth: string; // For internal use (filtering)
  year: string;
}

interface APIItem {
  id: string;
  attributes: {
    title: string;
    changed: string;
    field_month_otherstock: string;
    field_year_otherstock: string;
    field_table_other_stock_exchange: {
      value: {
        [key: string]: string[] | string;
      };
    };
  };
}

const MONTH_ORDER = [
  "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
  "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
] as const;

type MonthKey = typeof MONTH_ORDER[number];

const isMonthKey = (value: string): value is MonthKey =>
  MONTH_ORDER.includes(value as MonthKey);

const monthLabelMap: Record<MonthKey, string> = {
  JANUARY: "January",
  FEBRUARY: "February",
  MARCH: "March",
  APRIL: "April",
  MAY: "May",
  JUNE: "June",
  JULY: "July",
  AUGUST: "August",
  SEPTEMBER: "September",
  OCTOBER: "October",
  NOVEMBER: "November",
  DECEMBER: "December",
};

const OtherStockExchange = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [entries, setEntries] = useState<StockExchangeEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const [selectedFY, setSelectedFY] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `/api/server-api-call?apiEndpoint=${encodeURIComponent("/jsonapi/node/other_stock_exchange_intimations?page[limit]=1000&sort=-created")}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            cache: "no-store",
          }
        );

        if (!response.ok) throw new Error("Failed to fetch data");
        const data = await response.json();
        const items: APIItem[] = data.data || [];

        const allEntries: StockExchangeEntry[] = [];

        items.forEach((item) => {
          const month = item.attributes.field_month_otherstock;
          const year = item.attributes.field_year_otherstock;
          const normalizedMonth = month?.trim().toUpperCase() || "";

          const rows = item.attributes.field_table_other_stock_exchange?.value || {};
          Object.entries(rows).forEach(([key, value]) => {
            if (key === "0" || key === "caption") return;

            const parsedRow = Array.isArray(value)
              ? value
              : typeof value === "object" && value !== null
                ? [value["0"], value["1"], value["2"]]
                : [];

            if (parsedRow.length < 3) return;

            const [title, date, file] = parsedRow;
            allEntries.push({
              title: title.trim(),
              date: date.trim(),
              file: file.trim(),
              month: month?.trim() || "",
              normalizedMonth,
              year,
            });
          });
        });

        setEntries(allEntries);
      } catch (error) {
        console.error("Error fetching stock exchange data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const uniqueMonths = useMemo(() => {
    const set = new Set(entries.map(e => e.normalizedMonth).filter(isMonthKey));
    return Array.from(set).sort(
      (a, b) => MONTH_ORDER.indexOf(a) - MONTH_ORDER.indexOf(b)
    );
  }, [entries]);

  const uniqueFYs = useMemo(() => {
    const set = new Set(entries.map(e => e.year));
    return Array.from(set).sort((a, b) => parseInt(b) - parseInt(a));
  }, [entries]);

  useEffect(() => {
    if (entries.length && uniqueMonths.length && uniqueFYs.length) {
      setSelectedMonth(uniqueMonths[0]);
      setSelectedFY(uniqueFYs[0]);
    }
  }, [entries, uniqueMonths, uniqueFYs]);

  const filteredEntries = useMemo(() => {
    return entries.filter(entry => {
      return (
        entry.normalizedMonth === selectedMonth &&
        entry.year === selectedFY
      );
    });
  }, [entries, selectedMonth, selectedFY]);

  if (loading) return <Skeleton variant="rectangular" width="100%" height={200} />;

  return (
    <Box sx={{ maxWidth: "1920px", mx: "auto", px: isSmallScreen ? "16px" : 0, mb: "80px" }}>
      <Box
        display="flex"
        flexDirection={isSmallScreen ? "column" : "row"}
        alignItems={isSmallScreen ? "left" : "center"}
        justifyContent="space-between"
        pb="64px"
      >
        <ReddyTypography variant="H2" sx={{ marginBottom: isSmallScreen ? "32px" : "0" }}>
          Other Stock Exchange Intimations
        </ReddyTypography>

        <Box display="flex" alignItems="center" justifyContent="flex-end" gap={2}>
          <FilterDropdown
            menuOptions={uniqueMonths.map(m => ({
              label: isMonthKey(m) ? monthLabelMap[m] : m,
              value: m
            }))}
            onSelect={setSelectedMonth}
            defaultValue={selectedMonth || ""}
          />
          <FilterDropdown
            menuOptions={uniqueFYs.map(fy => ({ label: fy, value: fy }))}
            onSelect={setSelectedFY}
            defaultValue={selectedFY || ""}
          />
        </Box>
      </Box>

      {isSmallScreen ? (
        <Box>
          {filteredEntries.map((item, index) => (
            <Box key={index} sx={{ py: "24px", borderBottom: "1px solid #EAEAEA" }}>
              <ReddyTypography sx={{ pb: "8px" }} variant="B3">{item.date}</ReddyTypography>
              <ReddyTypography sx={{ pb: "16px" }} variant="B3">{item.title}</ReddyTypography>
              <Button
                variant="link_cta"
                href={item.file.startsWith("http") ? item.file : `${process.env.NEXT_PUBLIC_BASE_IMAGE_URL?.replace(/\/$/, "")}/sites/default/files/Otherstockexchangepdfs/${item.file}`}
              >
                Know More
              </Button>
            </Box>
          ))}
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ overflowX: "auto", boxShadow: "none", border: "1px solid #BFBFBF", borderRadius: "8px" }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#F5F5F5" }}>
              <TableRow>
                <TableCell sx={{ minWidth: "150px" }}>
                  <ReddyTypography variant="B1"><strong>Date</strong></ReddyTypography>
                </TableCell>
                <TableCell>
                  <ReddyTypography variant="B1"><strong>Title</strong></ReddyTypography>
                </TableCell>
                <TableCell sx={{ minWidth: "150px" }}>
                  <ReddyTypography variant="B1"><strong>Link</strong></ReddyTypography>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredEntries.map((item, index) => (
                <TableRow key={index}>
                  <TableCell><ReddyTypography variant="B3">{item.date}</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B3">{item.title}</ReddyTypography></TableCell>
                  <TableCell>
                    <Button
                      variant="link_cta"
                      href={item.file.startsWith("http") ? item.file : `${process.env.NEXT_PUBLIC_BASE_IMAGE_URL?.replace(/\/$/, "")}/sites/default/files/Otherstockexchangepdfs/${item.file}`}
                    >
                      Know More
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default OtherStockExchange;