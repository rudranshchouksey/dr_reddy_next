"use client";

import React, { useEffect, useState } from "react";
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

interface StockExchangeEntry {
  date: string;
  particulars: string;
  issued: string;
  cancelled: string;
  cumulative: string;
}

interface APIItem {
  id: string;
  attributes: {
    title: string;
    changed: string;
    field_equity_dividend_history_la: {
      value: {
        [key: string]: string[];
      };
    };
  };
}

const Equity = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [entries, setEntries] = useState<StockExchangeEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `/api/server-api-call?apiEndpoint=${encodeURIComponent("/jsonapi/node/equity_dividend_history")}`,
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
          const rows = item.attributes.field_equity_dividend_history_la?.value || {};

          Object.keys(rows).forEach((key) => {
            if (key === "0" || key === "caption") return;
            const row = rows[key];

            if (Array.isArray(row) && row.length >= 5) {
              const [date, particulars, issued, cancelled, cumulative] = row;
              if (date && particulars && cumulative) {
                allEntries.push({ date, particulars, issued, cancelled, cumulative });
              }
            }
          });
        });

        setEntries(allEntries);
      } catch (error) {
        console.error("Error fetching equity dividend data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <Skeleton variant="rectangular" width="100%" height={200} />;
  }

  return (
    <Box
      sx={{
        maxWidth: "1920px",
        mx: "auto",
        paddingInline: isSmallScreen ? "16px" : "0",
        mb: "80px",
      }}
    >
      {isSmallScreen ? (
        <Box>
          {entries.map((item, index) => (
            <Box key={index} sx={{ py: "24px", borderBottom: "1px solid #EAEAEA" }}>
              <ReddyTypography sx={{ pb: "8px" }} fontWeight={700} variant="B3">
                {item.particulars}
              </ReddyTypography>
              <ReddyTypography sx={{ pb: "8px", display: "block" }} variant="Tg">
                <span>Date:</span> {item.date}
              </ReddyTypography>
              <ReddyTypography sx={{ pb: "8px", display: "block" }} variant="Tg">
                <span>Issued:</span> {item.issued}
              </ReddyTypography>
              <ReddyTypography sx={{ pb: "8px", display: "block" }} variant="Tg">
                <span>Cancelled:</span> {item.cancelled}
              </ReddyTypography>
              <ReddyTypography sx={{ pb: "8px", display: "block" }} variant="Tg">
                <span>Cumulative:</span> {item.cumulative}
              </ReddyTypography>
            </Box>
          ))}
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ overflowX: "auto", boxShadow: 'none', border: "1px solid #BFBFBF", borderRadius: "8px" }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#F5F5F5" }}>
              <TableRow>
                <TableCell>
                  <ReddyTypography variant="B1"><strong>Date</strong></ReddyTypography>
                </TableCell>
                <TableCell>
                  <ReddyTypography variant="B1"><strong>Particulars</strong></ReddyTypography>
                </TableCell>
                <TableCell>
                  <ReddyTypography variant="B1"><strong>Issued</strong></ReddyTypography>
                </TableCell>
                <TableCell>
                  <ReddyTypography variant="B1"><strong>Cancelled</strong></ReddyTypography>
                </TableCell>
                <TableCell>
                  <ReddyTypography variant="B1"><strong>Cumulative</strong></ReddyTypography>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {entries.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <ReddyTypography variant="B3">{item.date}</ReddyTypography>
                  </TableCell>
                  <TableCell>
                    <ReddyTypography variant="B3">{item.particulars}</ReddyTypography>
                  </TableCell>
                  <TableCell>
                    <ReddyTypography variant="B3">{item.issued}</ReddyTypography>
                  </TableCell>
                  <TableCell>
                    <ReddyTypography variant="B3">{item.cancelled}</ReddyTypography>
                  </TableCell>
                  <TableCell>
                    <ReddyTypography variant="B3">{item.cumulative}</ReddyTypography>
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

export default Equity;
