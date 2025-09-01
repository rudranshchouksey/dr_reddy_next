"use client";

import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { Box, Typography, CircularProgress, Container, TextField, InputAdornment, useTheme, useMediaQuery } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import debounce from "lodash.debounce";
import SearchIcon from "@mui/icons-material/Search";

import Desktop_Logo from "@/assets/images/Logo/desktop_logo.png";
import TabListComponent from "../TabListComponent";
import TabPanel from "@mui/lab/TabPanel";
import TabContext from "@mui/lab/TabContext";
import ReddyTypography from "../ReddyTypography";

export const FileContentMachineNamesCatalog = [
  "field_upload_file", "field_video", "field_pireports", "field_speech1", "field_speech2",
  "field_creditrating", "field_file", "field_file_", "field_file_buyback",
  "field_file_dailyreporting", "field_file_governance", "field_file_governancelist",
  "field_file_governancereports", "field_file_moa", "field_file_other_stock_exchange_",
  "field_file_quarterly", "field_file_secfillings", "field_file_shares", "field_file_unpaid",
  "field_file_view", "field_flile", "field_governanceview"
];

interface SearchPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchResponseItem {
  id?: string;
  type?: string;
  attributes: {
    title?: string;
    field_content?: { value?: string };
    field_slug?: string;
  };
  relationships?: Record<string, { data?: { id: string } }>;
  fileUrl?: string;
}

export const CATEGORY_MAP: Record<string, string> = {
  "node--businessproductarticles": "Content Hub",
  "node--video-podcast": "Content Hub",
  "node--video_and_podcast": "Content Hub",
  "node--landing_page_news": "Content Hub",
  "node--landingpagearticles": "Content Hub",
  "node--pressreleases": "Newsroom",
  "node--media_notes": "Newsroom",
  "node--presentationsreports": "Newsroom",
  "node--investorreports": "Document",
  "node--quarterly_reports": "Document",
  "node--sec_filings": "Document",
  "node--moa_and_aoa": "Document",
  "node--sustainability_reports": "Document",
  "node--earningcallreports": "Document",
  "node--investordayreports": "Document",
  "node--year_2021_details_of_unpaid_and_": "Document",
  "node--daily_reporting_to_stock_exchang": "Document",
  "node--buyback": "Document",
  "node--corporate_governance_reports": "Document",
  "node--governanceearningscall": "Document",
  "node--certifications": "Document",
  "node--statutorycommunication": "Document",
  "node--amalgamationreports": "Document",
  "node--creditrating": "Document",
  "node--other_stock_exchange_resource": "Document",
  "node--location": "Document",
  "node--pages": "Pages"
};

const SearchPopup = ({ isOpen, onClose }: SearchPopupProps) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResponseItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedTab, setSelectedTab] = useState<string>("");
  const controllerRef = useRef<AbortController | null>(null);

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'))

  // const excludedTypes = useMemo(() => new Set([
  //   "node--video-podcast", "node--video_and_podcast", "node--landingpagearticles",
  //   "node--location", "node--testimonials", "node--boardofdirectors",
  //   "node--aboutusarticles", "node--impactarticles", "node--peoplestoriesarticles",
  //   "node--leadershipvideos"
  // ]), []);

  const includedTypes = useMemo(() => new Set([
    "node--businessproductarticles",
    "node--landing_page_news",
    "node--pressreleases",
    "node--media_notes",
    "node--presentationsreports",
    "node--investorreports",
    "node--quarterly_reports",
    "node--sec_filings",
    "node--moa_and_aoa",
    "node--sustainability_reports",
    "node--earningcallreports",
    "node--investordayreports",
    "node--year_2021_details_of_unpaid_and_",
    "node--daily_reporting_to_stock_exchang",
    "node--buyback",
    "node--corporate_governance_reports",
    "node--governanceearningscall",
    "node--certifications",
    "node--statutorycommunication",
    "node--amalgamationreports",
    "node--creditrating",
    "node--other_stock_exchange_resource",
    "node--pages"
  ]), []);


  const fetchFileUrl = useCallback(async (fileId: string): Promise<string> => {
    try {
      const res = await fetch(`/api/server-api-call?apiEndpoint=${encodeURIComponent(`/jsonapi/file/file/${fileId}`)}`);
      if (!res.ok) throw new Error("Failed to fetch file");
      const data = await res.json();
      return data?.data?.attributes?.uri?.url || "";
    } catch (e) {
      console.error("File fetch error", e);
      return "";
    }
  }, []);

  const fetchSearchResults = useCallback(async (query: string) => {
    // Abort previous request if in progress
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `/api/server-api-call?apiEndpoint=${encodeURIComponent(`/jsonapi/index/search_pages?filter[fulltext]=${query.toLowerCase()}`)}`,
        { signal: controller.signal }
      );

      if (!res.ok) throw new Error("Failed to fetch reports");

      const data = await res.json();
      const rawResults = data.data || [];

      // Render immediately
      const placeholderResults: SearchResponseItem[] = rawResults.map((item: SearchResponseItem) => ({
        ...item,
        fileUrl: "",
      }));
      setResults(placeholderResults);

      // Parallel non-blocking fileUrl fetches (no await)
      rawResults.forEach(async (item: SearchResponseItem, idx: number) => {
        if (controller.signal.aborted) return;

        const key = Object.keys(item.relationships || {}).find((k) =>
          FileContentMachineNamesCatalog.includes(k)
        );
        const fileId = key && item.relationships?.[key]?.data?.id;
        if (!fileId) return;

        const fileUrl = await fetchFileUrl(fileId);
        if (controller.signal.aborted) return;

        setResults((prev) => {
          const updated = [...prev];
          if (updated[idx]) updated[idx] = { ...updated[idx], fileUrl };
          return updated;
        });
      });
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== "AbortError") {
        console.error("Search error:", err);
        setError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  }, [fetchFileUrl]);

  const debouncedSearch = useCallback(
    debounce((q: string) => {
      fetchSearchResults(q);
    }, 500), // 500ms delay
    [fetchSearchResults]
  );
  // const debouncedSearch = useMemo(() => debounce(fetchSearchResults, 500), [fetchSearchResults]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    debouncedSearch(query);

    return () => {
      debouncedSearch.cancel(); // Cancel on cleanup to prevent stacking
    };
  }, [query, debouncedSearch]);

  const categorizedResults = useMemo(() => {
    return results.reduce((acc, item) => {
      if (!item.type || !includedTypes.has(item.type)) return acc;

      const cat = CATEGORY_MAP[item.type] || "";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(item);
      return acc;
    }, {} as Record<string, SearchResponseItem[]>);
  }, [results, includedTypes]);


  const formattedTabList = useMemo(() => {
    const tabs = Object.entries(categorizedResults).map(([cat, items]) => ({
      label: `${cat} (${items.length})`,
      value: cat.toLowerCase().replace(/\s+/g, "-"),
      category: cat
    }));
    return [{ label: `All Results (${results.length})`, value: "all-results", category: "All" }, ...tabs];
  }, [categorizedResults, results]);


  useEffect(() => {
    if (!selectedTab && formattedTabList.length) setSelectedTab("all-results");
  }, [formattedTabList, selectedTab]);

  const getHref = (result: SearchResponseItem): string | null => {
    const slug = result.attributes?.field_slug || "";
    switch (result.type) {
      case "node--businessproductarticles": return `/articles?4#${result.id}`;
      case "node--landing_page_news": return `/detail-news?1#${result.id}`;
      case "node--pages": return slug;
      default:
        return result.fileUrl || "#";
    }
  };

  const renderResult = (result: SearchResponseItem, category: string, index: number) => {
    const content = result.attributes?.field_content?.value || "";
    if (/<img\s/i.test(content)) return null;

    const card = (
      <Box key={index} mb={'40px'}>
        <ReddyTypography variant="Tg" sx={{
          padding: "3.5px 12px",
          backgroundColor: "#E9F0EF",
          borderRadius: '2px',
          marginBottom: "8px",
          display: "inline-block"
        }}>{category}</ReddyTypography>
        <ReddyTypography variant="B1" fontWeight={600}>{result.attributes?.title}</ReddyTypography>
        <Box
          sx={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", textOverflow: "ellipsis", marginTop: "10px" }}
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </Box>
    );

    const href = getHref(result);
    return href ? <a href={href} key={index} style={{ textDecoration: "none", color: "inherit" }}>{card}</a> : card;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="search-popup-overlay"
          style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100vh", backgroundColor: "#fff", zIndex: 1400, padding: "2rem", overflowY: "auto" }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3, gap: isSmallScreen ? "0" : "40px" }} className="search">
            <Image style={{ display: isSmallScreen ? 'none' : "inline-block" }} src={Desktop_Logo} alt="Logo" width={148} height={32} />
            <TextField
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type to search..."
              fullWidth
              variant="standard"
              InputProps={{ startAdornment: (<InputAdornment position="start"><SearchIcon /></InputAdornment>) }}
              sx={{ fontSize: "1.2rem" }}
            />
            <X style={{ cursor: "pointer", width: "32px", height: "32px", color: "#5225B5" }} className="purpleIcon" onClick={onClose} />
          </Box>

          <Container maxWidth="md">
            <Box sx={{ paddingInline: "16px" }}>
              {loading && <CircularProgress />}
              {error && <Typography color="error">{error}</Typography>}
              {results.length > 0 && (
                <>
                  <ReddyTypography variant="H3" sx={{ color: "#D4D4D4" }}>{results.length} Results</ReddyTypography>
                  <TabContext value={selectedTab}>
                    <TabListComponent value={selectedTab} list={formattedTabList} onChange={setSelectedTab} paddingleft="0" />
                    {formattedTabList.map(({ value, category }) => (
                      <TabPanel key={value} value={value}>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                          {(value === "all-results"
                            ? results
                            : categorizedResults[category])
                            ?.map((item, index) => {
                              const realCategory = CATEGORY_MAP[item.type!] || "Uncategorized";
                              return renderResult(item, realCategory, index);
                            })}

                        </Box>
                      </TabPanel>
                    ))}

                  </TabContext>
                </>
              )}
            </Box>
          </Container>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchPopup;
