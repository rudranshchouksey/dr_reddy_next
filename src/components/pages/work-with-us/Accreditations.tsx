/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import ReddyTypography from '@/components/common/ReddyTypography';
import ReddyCarousel from '@/components/common/Carousel';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

export type AccreditationsCredCredProps = {
  headline: string;
  oc_items: {
    fields: {
      image: string;
      title: string;
    }
  }[];
};

const AwardItem = ({ image, title }: { image: string; title: string }) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      gap: 1,
    }}
  >
    <Box sx={{ height: { xs: "70px", lg: "80px" }, width: { xs: "90px", lg: "110px" }, mb: 3 }}>
      <img
        src={image}
        alt={title}
        loading="lazy"
        style={{ height: "100%", width: "100%", objectFit: "contain" }}
      // className='awards-image-item'
      />
    </Box>
    <ReddyTypography variant="B1" color={"var(--neutral-200)"} fontWeight={700}>{title}</ReddyTypography>
  </Box>
);

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const AccreditationsCredSection = ({ headline, oc_items }: AccreditationsCredCredProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
  const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

  return (
    <Box sx={{ mb: isMobile ? '95px' : '150px', px: isMobile ? '16px' : '40px', paddingRight: 0 }}>
      <MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)} sx={{ pr: isMobile ? '16px' : '40px' }}>
        <ReddyTypography
          variant="H2"
          sx={{
            textAlign: 'center',
            mb: isMobile ? '56px' : '120px',
          }}
          color="var(--neutral-100)"
        >
          {headline}
        </ReddyTypography>
      </MotionTitleBox>

      <MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)}>
        <ReddyCarousel
          slides={oc_items.map((item, i) => (
            <div key={i} style={{ height: '100%' }}>
              <AwardItem image={item.fields.image} title={item.fields.title} />
            </div>
          ))}
          loop
          showPagination={false}
          spaceBetween={20}
          slidesPerView={5.5}
          navigation={false}
          autoplay={true}
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            360: {
              slidesPerView: 1.5,
              spaceBetween: 20,
            },
            640: {
              slidesPerView: 1.2,
              spaceBetween: 25,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 25,
            },
            1024: {
              slidesPerView: 5.5,
              spaceBetween: 30,
            },
          }}
        />
      </MotionDescBox>
    </Box>
  );
};

export default AccreditationsCredSection;