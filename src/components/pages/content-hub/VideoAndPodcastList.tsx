'use client';

import React, { useRef } from 'react';
import { Box, useTheme, useMediaQuery } from '@mui/material';
import ReddyCarousel from '@/components/common/Carousel';
import VideoCard from '@/components/common/ui/VideoCard/VideoCard';
import './videoandpodcastList.scss'
import ReddyTypography from '@/components/common/ReddyTypography';
import Button from '@/components/common/Button/Button';
import { removeInternalPrefix } from '@/utils/normalizeUrls';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

export type PodcastVideoItem = {
  resources: {
    fields: {
      background_video: string;
      eyebrow: string;
      image: string;
      title: string;
    }
  }[];
  title: string;
  cta: {
    url: string;
    title: string;
  }[];
};

const MotionBox = motion(Box);

const VideosAndPodcasts = ({ resources, title, cta }: PodcastVideoItem) => {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const { ref: titleRef, inView: isTitleInView } = useInViewOnce(0.1);
  const { ref: carouselRef, inView: isCarouselInView } = useInViewOnce(0.1);

  const actualSlidesPerView = isMobile ? 1.2 : 3.2;
  const disableNavButtons = resources.length <= actualSlidesPerView;

  return (
    <Box sx={{ px: { xs: 0, lg: 0 }, maxWidth: '1920px', mx: 'auto', mt: "100px", position: "relative" }}>
      <MotionBox ref={titleRef} {...fadeInUp(isTitleInView)} display="flex" justifyContent="space-between" alignItems="center" mb={"48px"} sx={{ px: { xs: 2, lg: 4 } }}>
        <Box >
          <ReddyTypography variant="H2" color='var(--neutral-100)' fontWeight={400}>{title}</ReddyTypography>
          {/* <ReddyTypography variant="B3" color='var(--neutral-200)' fontWeight={400}>
        Hear about Dr. Reddy’s work and culture from our leadership 
        </ReddyTypography> */}
        </Box>
        {!isMobile && <Button href={removeInternalPrefix(cta?.[0]?.url)} variant='primary_button'>{cta?.[0]?.title}</Button>}
      </MotionBox>

      <MotionBox ref={carouselRef} {...fadeInUp(isCarouselInView)} sx={{ pl: { xs: 2, lg: 4 }, position: "relative" }}>
        <ReddyCarousel
          slides={
            resources.map((item, key) => (
              <VideoCard
                key={key}
                title={item.fields.eyebrow}
                description={item.fields.title}
                thumbnail={item.fields.image}
                videoSrc={item.fields.background_video}
              />
            ))
          }
          prevRef={(prevRef as React.RefObject<HTMLButtonElement>)}
          nextRef={(nextRef as React.RefObject<HTMLButtonElement>)}
          spaceBetween={24}
          slidesPerView={actualSlidesPerView}
          loop={!disableNavButtons}
          showPagination={true}
          navigation={false}
        />

        {!disableNavButtons && (
          <Box sx={{ display: isMobile ? "none" : 'flex', gap: '12px', ml: 2, position: "absolute", right: isMobile ? "16px" : "40px", bottom: "-5px", zIndex: "99" }}>
            <Button variant='icon_button' ref={prevRef} direction="left" className="arrowBtn" />
            <Button variant='icon_button' ref={nextRef} direction="right" className="arrowBtn" />
          </Box>
        )}

        {isMobile && (
          <Box sx={{ display: "flex", justifyContent: "center", width: "100%", paddingTop: "32px" }}>
            <Button href={removeInternalPrefix(cta?.[0]?.url)} variant='primary_button'>{cta?.[0]?.title}</Button>
          </Box>
        )}
      </MotionBox>
    </Box>
  );
};

export default VideosAndPodcasts;
