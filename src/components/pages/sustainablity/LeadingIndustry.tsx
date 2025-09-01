'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Box, Typography, Button, useMediaQuery, useTheme } from '@mui/material';
import ReddyTypography from '@/components/common/ReddyTypography';
import ReddyCarousel from '@/components/common/Carousel';
import icon from "@/assets/images/arrow-right-solid.svg";
import iconLeft from "@/assets/images/arrow-left-solid.svg";
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Controller } from "swiper/modules";
import { FreeMode, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import styled from "styled-components";

export type LeadingIndustryProps = {
  headline: string;
  li_items: {
    fields: {
      year: string;
      title: string;
      description: string;
      image: string;

    };

  }[];
};

const decodeHtml = (html: string): string => {
  if (typeof window === "undefined") return html;
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
};

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const SustainabilityTimeline = ({ headline, li_items }: LeadingIndustryProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [percent, setPercent] = useState(0);
  const [fixedLenVal, setfixedLenVal] = useState(0);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
  const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

  const contentSwiperRef = useRef<SwiperType | null>(null);
  const timelineSwiperRef = useRef<SwiperType | null>(null);
  const [controlledSwiper, setControlledSwiper] = useState<SwiperType | null>(null);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const steps = li_items.length - 1;

  const handleYearClick = (index: number) => {
    contentSwiperRef.current?.slideTo(index);
    timelineSwiperRef.current?.slideTo(index);
  };

  useEffect(() => {
    const rect = containerRef?.current?.getBoundingClientRect() || 0;
    if (rect) {
      const val = (rect?.width / li_items.length) / 2
      setfixedLenVal(val)
      setPercent(
        fixedLenVal + ((activeIndex / steps) * (rect.width - 2 * fixedLenVal))
      );
    }
  },)

  // const percent = (activeIndex / steps) * 100;

  const slides = li_items.map((item, index) => (
    <Box
      key={index}
      sx={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        gap: "26px",
        alignItems: 'flex-start',
        width: '100%',
        background: "#ffffff"
      }}
    >
      <Box
        component="img"
        src={item.fields.image}
        alt={item.fields.title}
        sx={{
          borderRadius: 2,
          width: isMobile ? '100%' : '60%',
          height: isMobile ? "240px" : "429px",
          objectFit: 'contain',
          objectPosition: "top center",
          flex: 1
        }}
      />
      <Box sx={{ textAlign: isMobile ? 'center' : 'left', flex: 1 }}>
        <ReddyTypography variant="H4" fontWeight={700} sx={{ marginTop: isMobile ? "0" : "20px", marginBottom: isMobile ? "12px" : "16px" }}>
          {item.fields.title}
        </ReddyTypography>
        <ReddyTypography variant="B3" sx={{ whiteSpace: 'pre-line' }}>
          {decodeHtml(item.fields.description)}
        </ReddyTypography>
      </Box>
    </Box>
  ));

  return (
    <Box sx={{ my: isMobile ? "95px" : "150px", px: isMobile ? "16px" : "40px" }}>
      <MotionTitleBox
        ref={titleBoxRef}
        {...fadeInUp(titleBoxInView)}
        sx={{
          width: isMobile ? "100%" : "80%",
          textAlign: "center",
          mx: "auto",
          mb: isMobile ? "40px" : "64px",
        }}
      >
        <ReddyTypography variant='H2' color="var(--neutral-100)" sx={{ display: 'inline-block' }}>{headline}</ReddyTypography>
      </MotionTitleBox>

      <MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)}>


        {isMobile && (
          <>
            {/* Main Content Swiper */}
            <Swiper
              modules={[FreeMode, Thumbs, Controller]}
              spaceBetween={30}
              onSwiper={setControlledSwiper}
              onSlideChange={(swiper) => {
                setActiveIndex(swiper.activeIndex);
                timelineSwiperRef.current?.slideTo(swiper.activeIndex); // 👈 Add this
              }}
              slidesPerView={1}
              centeredSlides={true}
              grabCursor={true}
              // style={{ minHeight: 300 }}
              controller={{ control: controlledSwiper }}
            >
              {li_items.map((item, idx) => (
                <SwiperSlide key={item.fields.year}>
                  <Box
                    key={idx}
                    sx={{
                      display: 'flex',
                      flexDirection: isMobile ? 'column' : 'row',
                      gap: "26px",
                      alignItems: 'flex-start',
                      width: '100%',
                      background: "#ffffff"
                    }}
                  >
                    <Box
                      component="img"
                      src={item.fields.image}
                      alt={item.fields.title}
                      sx={{
                        borderRadius: 2,
                        width: isMobile ? '100%' : '60%',
                        height: isMobile ? "240px" : "429px",
                        objectFit: 'contain',
                        objectPosition: "top center",
                        flex: 1
                      }}
                    />
                    <Box sx={{ textAlign: isMobile ? 'center' : 'left', flex: 1 }}>
                      <ReddyTypography variant="H4" fontWeight={700} sx={{ marginTop: isMobile ? "0" : "20px", marginBottom: isMobile ? "12px" : "16px" }}>
                        {item.fields.title}
                      </ReddyTypography>
                      <ReddyTypography variant="B3" sx={{ whiteSpace: 'pre-line' }}>
                        {decodeHtml(item.fields.description)}
                      </ReddyTypography>
                    </Box>
                  </Box>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Year Navigation Swiper */}
            <YearNavWrapper>
              <Swiper
                onSwiper={(swiper) => (timelineSwiperRef.current = swiper)}
                spaceBetween={16}
                slidesPerView="auto"
                freeMode={false}
                centeredSlides={true}
                watchSlidesProgress
                modules={[Controller]}
                controller={{ control: controlledSwiper }}
                className='year-custom-swiper'
              >
                {li_items.map((item, idx) => (
                  <SwiperSlide
                    key={item.fields.year}
                    style={{ width: "auto", display: "flex", justifyContent: "center" }}
                    onClick={() => handleYearClick(idx)}
                  >
                    <YearButton $active={idx === activeIndex}>{item.fields.year}</YearButton>
                  </SwiperSlide>
                ))}
              </Swiper>
            </YearNavWrapper>
          </>
        )}
        {!isMobile && (
          <>
            <ReddyCarousel
              slides={slides}
              loop={true}
              spaceBetween={32}
              slidesPerView={1}
              prevRef={(prevRef as React.RefObject<HTMLButtonElement>)}
              nextRef={(nextRef as React.RefObject<HTMLButtonElement>)}
              showPagination={false}
              effectType="fade"
              slideTo={activeIndex}
              navigation={false}
            />

            <Box
              sx={{
                mt: { xs: 5, lg: 10 },
                position: 'relative',
                display: "flex",
                justifyContent: { xs: "center", lg: "space-between" },
                alignItems: "center"
              }}
            >
              <Box sx={{ width: { xs: "100%", lg: "90%" }, position: "relative" }} id="timeline-bar" ref={containerRef}>
                <Box
                  sx={{
                    position: 'absolute',
                    top: 26,
                    left: 0,
                    right: 0,
                    height: 2,
                    backgroundColor: '#E0E0E0',
                    zIndex: 1,
                    width: "100%"
                  }}
                />

                <Box
                  sx={{
                    position: 'absolute',
                    top: 26,
                    left: 0,
                    height: 2,
                    width: `${percent}px`,
                    backgroundColor: '#7300AC',
                    zIndex: 2,
                    transition: 'width 0.3s ease',
                    maxWidth: "inherit"
                  }}
                />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', zIndex: 3, position: "relative" }}>
                  {li_items.map((item, index) => (
                    <Box
                      key={index}
                      sx={{ textAlign: 'center', width: '100%', cursor: 'pointer' }}
                      onClick={() => {
                        setActiveIndex(index);
                      }}>
                      <Typography
                        variant="body2"
                        fontWeight={index === activeIndex ? 700 : 400}
                        sx={{
                          color: index === activeIndex ? '#7300AC' : '#999',
                          mb: index === activeIndex ? 0.25 : 0.5,
                        }}
                      >
                        {item.fields.year}
                      </Typography>
                      <Box
                        sx={{
                          width: index === activeIndex ? 10 : 6,
                          height: index === activeIndex ? 10 : 6,
                          backgroundColor: index <= activeIndex ? '#7300AC' : '#999',
                          borderRadius: '50%',
                          mx: 'auto',
                          mb: "10px"
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              </Box>

              {/* Arrows */}
              {!isMobile && (
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button ref={prevRef} sx={arrowStyle} onClick={() => {
                    setActiveIndex((prev) =>
                      prev === 0 ? li_items.length - 1 : prev - 1
                    );
                  }}>
                    <img src={iconLeft.src} width="16" height="16" alt="Previous" />
                  </Button>
                  <Button ref={nextRef} sx={arrowStyle} onClick={() => {
                    setActiveIndex((prev) =>
                      prev === li_items.length - 1 ? 0 : prev + 1
                    );
                  }}>
                    <img src={icon.src} width="16" height="16" alt="Next" />
                  </Button>
                </Box>
              )}
            </Box>
          </>
        )}
      </MotionDescBox>
    </Box>
  );
};

const arrowStyle = {
  minWidth: 0,
  width: 40,
  height: 40,
  borderRadius: '50%',
  backgroundColor: 'rgba(115, 0, 172, 0.05)',
  boxShadow: '0 0 8px rgba(115, 0, 172, 0.2)',
  '&:hover': {
    backgroundColor: 'rgba(115, 0, 172, 0.1)',
  },
};

const YearButton = styled.div<{ $active: boolean }>`
  position: relative;
  font-size: 14px;
  font-weight: ${(props) => (props.$active ? "600" : "400")};
  color: ${(props) => (props.$active ? "#5225B5" : "#949494")};
  cursor: pointer;
  padding: 8px 16px;
  border-radius: 20px;
  scroll-snap-align: center;
  white-space: nowrap;

  &:before {
    content : '';
    position: absolute;
    top: 0px;
    left: 50%;
    transform: translateX(-50%);
    width : ${(props) => (props.$active ? "24px" : "4px")};;
    height : 4px;
    background : ${(props) => (props.$active ? "#5225B5" : "#949494")};
    border-radius : 4px;
    transition: all 0.2s ease;
  }
`;

const YearNavWrapper = styled.div`
  margin-top: 42px;
`;

export default SustainabilityTimeline;
