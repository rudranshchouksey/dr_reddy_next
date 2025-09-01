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
  TableRow,
  Paper,
} from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";
import Button from '@/components/common/Button/Button'

interface StockExchangeEntry {
  title: string;
  data: string;
}

interface APIItem {
  id: string;
  attributes: {
    field_table_stock: {
      value: {
        [key: string]: string[];
      };
    };
  };
}

const SharePrice = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [entries, setEntries] = useState<StockExchangeEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `/api/server-api-call?apiEndpoint=${encodeURIComponent("/jsonapi/node/stock_tickers?page[limit]=1000&sort=-created")}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            cache: "no-store",
          }
        );

        if (!response.ok) throw new Error("Failed to fetch");

        const data = await response.json();
        const items: APIItem[] = data.data || [];

        const result: StockExchangeEntry[] = [];

        items.forEach((item) => {
          const rows = item.attributes.field_table_stock?.value || {};

          Object.entries(rows).forEach(([key, row]) => {
            if (key === "caption") return;

            if (Array.isArray(row) && row.length >= 2) {
              const [title, data] = row;

              const cleanText = (text: string) => text.replace(/^\uFEFF/, '').trim();

              result.push({
                title: cleanText(title),
                data: cleanText(data),
              });
            }
          });
        });

        setEntries(result);
        console.log(data)

      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <Skeleton variant="rectangular" width="100%" height={200} />;

  return (
    <Box sx={{ maxWidth: "1920px", mx: "auto", px: isSmallScreen ? 2 : 0, mb: 10 }}>

      <Box display="flex" flexDirection={isSmallScreen ? "column" : "row"} alignItems={isSmallScreen ? "left" : "center"} justifyContent="space-between" pb="64px">
        <ReddyTypography variant="H2" sx={{ marginBottom: isSmallScreen ? "32px" : "0"}}>{`Share Price`}</ReddyTypography>
      </Box>

      {isSmallScreen ? (
        <Box>
          {entries.map((item, i) => (
            <Box key={i} sx={{ py: 3, borderBottom: "1px solid #EAEAEA" }}>
              <ReddyTypography variant="B2" sx={{ pb: 1 }}>{item.title}</ReddyTypography>
              <ReddyTypography variant="B3" color="#6a6a6a" sx={{ pb: 1 }}>{item.data}</ReddyTypography>
            </Box>
          ))}
        </Box>
      ) : (
        <Box>
          <Box mb={10}>
            <ReddyTypography variant="B1" fontWeight={700}>Stock Exchange</ReddyTypography>
            <Box mt={2} display='flex' flexDirection='column' gap='10px'>
              <ReddyTypography variant="B2">New York Stock Exchange (NYSE) (ADR listed)</ReddyTypography>
              <ReddyTypography variant="B2">National Stock Exchange (NSE)</ReddyTypography>
              <ReddyTypography variant="B2">Bombay Stock Exchange (BSE)</ReddyTypography>
              <ReddyTypography variant="B2">NSE IFSC Limited (NIL)</ReddyTypography>
            </Box>
          </Box>

          <Box>
            <ReddyTypography variant="B1" sx={{ mb: 2 }} fontWeight={700}>Stock Exchange</ReddyTypography>
            <TableContainer component={Paper} sx={{ overflowX: "auto", boxShadow: 'none', border: "1px solid #BFBFBF", borderRadius: "8px" }}>
              <Table>
                <TableBody>
                  {entries.map((item, i) => (
                    <TableRow key={i}>
                      <TableCell><ReddyTypography variant="B3">{item.title}</ReddyTypography></TableCell>
                      <TableCell><ReddyTypography variant="B3">{item.data}</ReddyTypography></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <Box>
              <Button variant="link_cta" href="https://www.nyse.com/quote/XNYS:RDY" openInNewTab={true} sx={{ marginTop: "32px" }}>
                <ReddyTypography variant="B2">New York Stock Exchange (NYSE) (ADR listed)</ReddyTypography>
              </Button>
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default SharePrice;
