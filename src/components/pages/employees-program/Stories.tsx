/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Skeleton,
} from "@mui/material";
import ReddyTypography from "@/components/common/ReddyTypography";

type ArticleItem = {
  title: string;
  field_coverimage: string;
  field_description: string;
};

const StoriesList = () => {

  const [stories, setStories] = useState<ArticleItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {

        const apiUrl = `api/lifeatdrl-articles`;
        const res = await fetch(`/api/server-api-call?apiEndpoint=${encodeURIComponent(apiUrl)}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to fetch stories data");
        }

        const data = await res.json();
        setStories(data?.data || []);
      } catch (err) {
        console.error("Data fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <Box sx={{ pt: { xs: 9, lg: 8 }, pb: { xs: 9, lg: 12 }, px: { xs: 2, lg: 5 } }}>
      {isLoading && (
        <Skeleton variant="rectangular" width="100%" height="100%" sx={{ minHeight: "500px", borderRadius: "8px" }} />
      )}
      <Grid container rowSpacing={{ xs: 7, lg: 6.5 }} columnSpacing={4}>
        {stories.map((item, key) => (
          <Grid key={key} size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Box height={"100%"} width={"100%"}>
              <Box sx={{ display: "flex", gap: { xs: 2, lg: 3 }, flexDirection: "column" }}>
                <Box sx={{ height: { xs: "248px", lg: "320px" }, width: "100%", borderRadius: 1, overflow: "hidden" }}>
                  <img
                    src={item.field_coverimage}
                    alt={item.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </Box>
                <Box>
                  <ReddyTypography
                    variant="B1"
                    sx={{ mb: 1 }}
                    color="var(--surface-200)"
                    fontWeight={700}
                  >
                    {item.title}
                  </ReddyTypography>
                  <ReddyTypography
                    variant="B2"
                    color="var(--neutral-200)"
                    fontWeight={400}
                  >
                    {item.field_description}
                  </ReddyTypography>
                </Box>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default StoriesList;
