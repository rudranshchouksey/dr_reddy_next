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
}

interface APIItem {
  id: string;
  attributes: {
    title: string;
    changed: string;
    field_table_other_stock_exchange: {
      value: {
        [key: string]: string[] | string;
      };
    };
  };
}

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const monthAbbrMap: { [key: string]: number } = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11
};

const parseDate = (str: string): Date | null => {
  const match = str.match(/^\d{2}-([A-Za-z]+)-\d{2}$/);
  if (!match) return null;
  const parts = str.split("-");
  const day = parseInt(parts[0]);
  const month = monthAbbrMap[parts[1].slice(0, 3)];
  const yearShort = parseInt(parts[2]);
  const year = yearShort < 50 ? 2000 + yearShort : 1900 + yearShort;
  return new Date(year, month, day);
};

const StockExchange = () => {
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
          `/api/server-api-call?apiEndpoint=${encodeURIComponent("/jsonapi/node/other_stock_exchange_intimations")}`,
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
          const rows = item.attributes.field_table_other_stock_exchange?.value || {};
          Object.entries(rows).forEach(([key, value]) => {
            if (key === "0" || key === "caption") return;
            if (!Array.isArray(value) || value.length < 3) return;
            const [title, date, file] = value;
            allEntries.push({ title: title.trim(), date: date.trim(), file: file.trim() });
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
    const monthSet = new Set<string>();
    entries.forEach(entry => {
      const d = parseDate(entry.date);
      if (d) monthSet.add(monthNames[d.getMonth()]);
    });
    return Array.from(monthSet).sort((a, b) => monthNames.indexOf(b) - monthNames.indexOf(a));
  }, [entries]);

  const uniqueFYs = useMemo(() => {
    const fySet = new Set<string>();
    entries.forEach(entry => {
      const d = parseDate(entry.date);
      if (d) {
        const fy = d.getMonth() < 3 ? `FY ${d.getFullYear()}` : `FY ${d.getFullYear() + 1}`;
        fySet.add(fy);
      }
    });
    return Array.from(fySet).sort((a, b) => parseInt(b.split(" ")[1]) - parseInt(a.split(" ")[1]));
  }, [entries]);

  useEffect(() => {
    if (entries.length && uniqueMonths.length && uniqueFYs.length) {
      setSelectedMonth(uniqueMonths[0]);
      setSelectedFY(uniqueFYs[0]);
    }
  }, [entries, uniqueMonths, uniqueFYs]);

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const d = parseDate(entry.date);
      if (!d) return false;
      const month = monthNames[d.getMonth()];
      const fy = d.getMonth() < 3 ? `FY ${d.getFullYear()}` : `FY ${d.getFullYear() + 1}`;
      return selectedMonth === month && selectedFY === fy;
    });
  }, [entries, selectedMonth, selectedFY]);

  if (loading) return <Skeleton variant="rectangular" width="100%" height={200} />;

  return (
    <Box sx={{ maxWidth: "1920px", mx: "auto", px: isSmallScreen ? "16px" : 0, mb: "80px" }}>
      <Box sx={{ display: "flex", gap: 2, mb: 4, flexWrap: "wrap" }}>
        <FilterDropdown
          menuOptions={uniqueMonths.map(m => ({ label: m, value: m }))}
          onSelect={setSelectedMonth}
          defaultValue={selectedMonth || ""}
        />
        <FilterDropdown
          menuOptions={uniqueFYs.map(fy => ({ label: fy, value: fy }))}
          onSelect={setSelectedFY}
          defaultValue={selectedFY || ""}
        />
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
                <TableCell><ReddyTypography variant="B1"><strong>Date</strong></ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B1"><strong>Title</strong></ReddyTypography></TableCell>
                <TableCell><ReddyTypography variant="B1"><strong>Link</strong></ReddyTypography></TableCell>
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

export default StockExchange;