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
  InputBase,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ReddyTypography from "@/components/common/ReddyTypography";
import Button from "@/components/common/Button/Button";

interface StockExchangeEntry {
  sr: string;
  sebi: string;
  weblink: string;
}

interface APIItem {
  id: string;
  attributes: {
    title: string;
    changed: string;
    field_disclosure_table: {
      value: {
        [key: string]: string[];
      };
    };
  };
}

const Disclosure = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const [entries, setEntries] = useState<StockExchangeEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          `/api/server-api-call?apiEndpoint=${encodeURIComponent("/jsonapi/node/disclosures_46")}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            cache: "no-store",
          }
        );

        if (!res.ok) throw new Error("Failed to fetch data");
        const json = await res.json();
        const items: APIItem[] = json.data || [];

        const parsed: StockExchangeEntry[] = [];

        items.forEach((item) => {
          const rows = item.attributes.field_disclosure_table?.value || {};

          Object.entries(rows).forEach(([key, row]) => {
            if (key === "0" || key === "caption") return;

            const [srRaw, sebi, weblink] = row;
            if (sebi && weblink) {
              parsed.push({
                sr: srRaw?.trim() || ".",
                sebi: sebi.trim(),
                weblink: weblink.trim(),
              });
            }
          });
        });

        setEntries(parsed);
      } catch (err) {
        console.error("Error fetching disclosure data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredEntries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return entries.filter(
      ({ sr, sebi, weblink }) =>
        sr.toLowerCase().includes(query) ||
        sebi.toLowerCase().includes(query) ||
        weblink.toLowerCase().includes(query)
    );
  }, [searchQuery, entries]);

  if (loading) return <Skeleton variant="rectangular" width="100%" height={200} />;

  return (
    <Box sx={{ maxWidth: "1920px", mx: "auto", px: isSmallScreen ? 2 : 0, mb: 10 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 9,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <ReddyTypography variant="H2">
          Disclosures under <br />
          Reg 46 of SEBI LODR
        </ReddyTypography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            border: "1px solid #ccc",
            borderRadius: "999px",
            px: 1.5,
            py: 0.5,
            width: isSmallScreen ? "100%" : "300px",
          }}
        >
          <InputBase
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{ flex: 1 }}
          />
          <SearchIcon />
        </Box>
      </Box>

      {isSmallScreen ? (
        <Box>
          {filteredEntries.map((item, index) => (
            <Box key={`${item.sr}-${index}`} sx={{ py: 3, borderBottom: "1px solid #EAEAEA" }}>
              {/* <ReddyTypography sx={{ pb: 1 }} variant="B3">
                {item.sr}
              </ReddyTypography> */}
              <ReddyTypography sx={{ pb: 2 }} variant="B2">
                {item.sebi}
              </ReddyTypography>
              <Button variant="link_cta" href={item.weblink}>
                Know More
              </Button>
            </Box>
          ))}
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ overflowX: "auto" }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#F5F5F5" }}>
              <TableRow>
                <TableCell sx={{ width: "auto", minWidth: "120px" }}>
                  <ReddyTypography variant="B1" sx={{ textAlign: "center" }}>
                    <strong>Sr. No.</strong>
                  </ReddyTypography>
                </TableCell>
                <TableCell sx={{ width: "auto" }}>
                  <ReddyTypography variant="B1">
                    <strong>
                      Particulars under Regulation 46 of SEBI (Listing Obligations and Disclosure Requirements)
                      Regulations, 2015
                    </strong>
                  </ReddyTypography>
                </TableCell>
                <TableCell sx={{ width: "auto", whiteSpace: "nowrap", minWidth: "240px" }}>
                  <ReddyTypography variant="B1">
                    <strong>Action</strong>
                  </ReddyTypography>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredEntries.map((item, index) => (
                <TableRow key={`${item.sr}-${index}`}>
                  <TableCell>
                    <ReddyTypography variant="B3" sx={{ textAlign: "center" }}>{item.sr}</ReddyTypography>
                  </TableCell>
                  <TableCell>
                    <ReddyTypography variant="B3">{item.sebi}</ReddyTypography>
                  </TableCell>
                  <TableCell>
                    <Button variant="link_cta" href={item.weblink}>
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

export default Disclosure;