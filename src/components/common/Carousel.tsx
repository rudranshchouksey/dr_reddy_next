import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import 'swiper/css/effect-fade';
import "../../assets/styles/patient-needs.scss";
import { Autoplay } from "swiper/modules";

import React, { useRef, useEffect } from "react";
import type { Swiper as SwiperType } from "swiper";
import { SwiperOptions } from "swiper/types";

interface CarouselProps {
  prevRef?: React.RefObject<HTMLButtonElement>;
  nextRef?: React.RefObject<HTMLButtonElement>;
  slides: React.ReactNode[];
  loop?: boolean;
  spaceBetween?: number;
  slidesPerView?: number;
  showPagination?: boolean;
  breakpoints?: SwiperOptions["breakpoints"];
  effectType?: string;
  slideTo?: number;
  navigation? : boolean;
  autoplay? : boolean;
}

const ReddyCarousel: React.FC<CarouselProps> = ({
  prevRef,
  nextRef,
  slides,
  loop = false,
  spaceBetween = 0,
  slidesPerView = 1,
  showPagination = false,
  breakpoints,
  effectType,
  slideTo = null,
  navigation=true,
  autoplay
}) => {
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper) return;

  if (typeof slideTo === 'number') {
    swiper.slideToLoop(slideTo); // or slideTo() if loop is false
  }

    if (showPagination) {
      swiper.pagination?.destroy?.();
      swiper.pagination?.init?.();
      swiper.pagination?.render?.();
      swiper.pagination?.update?.();
    }
    if (prevRef?.current && nextRef?.current) {
      if (swiper.params.navigation && typeof swiper.params.navigation === "object") {
        swiper.params.navigation.prevEl = prevRef.current;
        swiper.params.navigation.nextEl = nextRef.current;

        swiper.navigation?.destroy?.();
        swiper.navigation?.init?.();
        swiper.navigation?.update?.();

      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slideTo, showPagination, prevRef?.current, nextRef?.current]);

  return (
    <Swiper
      onSwiper={(swiper) => (swiperRef.current = swiper)}
      modules={[Navigation, Pagination, EffectFade, Autoplay]}
      loop={loop}
      spaceBetween={spaceBetween}
      slidesPerView={slidesPerView}
      breakpoints={breakpoints}
      navigation={navigation}
      pagination={showPagination ? { clickable: true } : false}
      className="theme-pagination"
      style={{ width: "100%", maxWidth: "100vw", paddingBottom: "16px" }}
      // onSlideChange={() => console.log('slide change')}
      effect={effectType == 'fade' ? 'fade' : 'slide'}
      autoplay={autoplay ? { delay: 2000, disableOnInteraction: false } : false}
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <div style={{ width: "100%", height: "100%" }}>{slide}</div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ReddyCarousel;


