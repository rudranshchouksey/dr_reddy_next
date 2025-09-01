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
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";


interface StockExchangeEntry {
  company: string;
  analyst: string;
  email: string;
}

interface APIItem {
  id: string;
  attributes: {
    title: string;
    changed: string;
    field_table_analyst: {
      value: {
        [key: string]: string[];
      };
    };
  };
}


const Analyst = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [entries, setEntries] = useState<StockExchangeEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `/api/server-api-call?apiEndpoint=${encodeURIComponent("/jsonapi/node/analyst_coverage?page[limit]=1000&sort=-created")}`,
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
          const rows = item.attributes.field_table_analyst?.value || {};
          Object.keys(rows).forEach((key) => {
            if (key === "0" || key === "caption") return;
            const [company, analyst, email] = rows[key];
            if (company && analyst && email) {
              allEntries.push({ company, analyst, email });
            }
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
      <Box display="flex" flexDirection={isSmallScreen ? "column" : "row"} alignItems={isSmallScreen ? "left" : "center"} justifyContent="space-between" pb="64px">
        <ReddyTypography variant="H2">Analyst Coverage</ReddyTypography>
      </Box>

      {isSmallScreen ? (
        <Box>
          {entries.map((item, index) => (
            <Box key={index} sx={{ py: "24px", borderBottom: "1px solid #EAEAEA" }}>
              <ReddyTypography sx={{ pb: "8px" }} variant="B3">{item.company}</ReddyTypography>
              <ReddyTypography sx={{ pb: "16px" }} variant="B3">{item.analyst}</ReddyTypography>
              <ReddyTypography sx={{ color: "#5225B5", display: "flex", gap: "3px", alignContent: "center" }} variant="B3"> <EmailOutlinedIcon /> {item.email}</ReddyTypography>
            </Box>
          ))}
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ overflowX: "auto" }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#F5F5F5", borderRadius: "0" }}>
              <TableRow>
                <TableCell><ReddyTypography variant="B1"><strong>Company</strong></ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B1"><strong>Analyst Name</strong></ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B1"><strong>E-mail</strong></ReddyTypography></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {entries.map((item, index) => (
                <TableRow key={index}>
                  <TableCell><ReddyTypography variant="B3">{item.company}</ReddyTypography></TableCell>
                  <TableCell><ReddyTypography variant="B3">{item.analyst}</ReddyTypography></TableCell>
                  <TableCell>
                    <ReddyTypography sx={{ color: "#5225B5", display: "flex", gap: "3px", alignContent: "center" }} variant="B3"> <EmailOutlinedIcon /> {item.email}</ReddyTypography>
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

export default Analyst;
