/* eslint-disable @next/next/no-img-element */
'use client';

import React from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import ReddyTypography from '@/components/common/ReddyTypography';
import ReddyCarousel from '@/components/common/Carousel';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

export type CredProps = {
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
    <Box>
      <img src={image} alt={title} height="72" loading="lazy" />
    </Box>
    <ReddyTypography variant="B1">{title}</ReddyTypography>
  </Box>
);

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const CredSection = ({ headline, oc_items }: CredProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
  const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

  return (
    <Box sx={{ mb: isMobile ? '80px' : '200px', px: isMobile ? '16px' : '40px' }}>
      <MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)}>
        <ReddyTypography
          color="var(--neutral-100)" variant="H2"
          sx={{
            textAlign: 'center',
            mb: isMobile ? '48px' : '120px',
          }}
        >
          {headline}
        </ReddyTypography>
      </MotionTitleBox>

      <MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)}>
        {isMobile ? (
          <ReddyCarousel
            slides={oc_items.map((item, i) => (
              <div key={i}>
                <AwardItem image={item.fields.image} title={item.fields.title} />
              </div>
            ))}
            loop
            spaceBetween={15}
            slidesPerView={1.5}
            navigation={false}
          />
        ) : (
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '56px',
            }}
          >
            {oc_items.map((item, index) => (
              <Box
                key={index}
                sx={{
                  flexBasis: 'calc((100% - 56px * 4) / 5)',
                  flexGrow: 0,
                  flexShrink: 0,
                  maxWidth: 'calc((100% - 56px * 4) / 5)',
                }}
              >
                <AwardItem image={item.fields.image} title={item.fields.title} />
              </Box>
            ))}
          </Box>
        )}
      </MotionDescBox>
    </Box>
  );
};

export default CredSection;
