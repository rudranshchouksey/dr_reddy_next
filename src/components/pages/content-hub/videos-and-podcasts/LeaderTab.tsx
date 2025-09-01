'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Skeleton,
  Typography,
  useMediaQuery, useTheme
} from '@mui/material';
import VideoCard from '@/components/common/ui/VideoCard/VideoCard';
import FilterDropdown from '@/components/common/Dropdown/FilterDropdown';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

type VideoItem = {
  eyebrow: string;
  title: string;
  videos: string;
  published_date?: string;
  createdAt?: string;
  thumbnail: string;
};

const MotionBox = motion(Box);

const LeaderTab: React.FC = () => {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [sortOrder, setSortOrder] = useState<string>('desc');
  const [loading, setLoading] = useState<boolean>(true);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const { ref: mainRef, inView: mainInView } = useInViewOnce(0.1);

  const handleClose = (selected?: string) => {
    if (selected) setSortOrder(selected);
  };

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);

        const apiUrl = `/api/video-podcast?sort=${sortOrder}`;
        const response = await fetch(`/api/server-api-call?apiEndpoint=${encodeURIComponent(apiUrl)}`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
          cache: 'no-store',
        });
        const data = await response.json();
        console.log(data)

        const rawVideos = data.tabs?.["leader’s_pov"] || [];
        setVideos(rawVideos);
      } catch (error) {
        console.error('Failed to fetch videos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [sortOrder]);

  const options = [
    { label: 'Newest First', value: 'desc' },
    { label: 'Oldest First', value: 'asc' },
  ];

  return (
    <MotionBox ref={mainRef} {...fadeInUp(mainInView)}>
      <Box
        className="tabs-mobile-spacing"
        display="flex"
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography className="para-3 text-gray font-weight-700" variant="body1">
          {`All Videos (${videos.length})`}
        </Typography>

        <FilterDropdown
          menuOptions={options}
          onSelect={(value: string) => handleClose(value)}
        />

      </Box>

      <Box maxWidth="1920px" mx="auto" px={isSmallScreen ? 2 : 0}>
        <Box
          display="grid"
          gridTemplateColumns={{
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
          gap={"32px"}
          mt={isSmallScreen ? "32px" : "40px"}
          rowGap={isSmallScreen ? "38px" : "48px"}
        >
          {loading
            ? Array.from({ length: 6 }).map((_, index) => (
              <Skeleton
                key={index}
                variant="rounded"
                sx={{ borderRadius: 2, width: "100%", height: { xs: 200, lg: 350 } }}
              />
            )) : (
              videos.map((video, index) => (
                <Box key={index}>
                  <VideoCard
                    title={video.eyebrow}
                    description={video.title}
                    videoSrc={video.videos}
                    thumbnail={video?.thumbnail}
                  />
                </Box>
              )))}
        </Box>
      </Box>

      <Box className="pagination-card" mb={isSmallScreen ? "72px" : "124px"}></Box>
    </MotionBox>
  );
};

export default LeaderTab;
