'use client';

import IconCard from "@/components/common/cards/IconCard";
import ReddyCarousel from "@/components/common/Carousel";
import ReddyTypography from "@/components/common/ReddyTypography";
import { fadeInUp } from "@/lib/constants/animation";
import { getRivUrlByIndex } from "@/lib/constants/riveAnimations";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import { Box, useTheme, useMediaQuery, Link } from "@mui/material";
// import { height } from "@mui/system";
import { motion } from "framer-motion";

export type StrategyProps = {
  headline: string;
  sub_headline: string;
  strategy_items: {
    fields: {
      description: string;
      title: string;
      cta: {
        url: string,
        title: string
      }[]
    }
  }[];
};

function highlightText(text: string, target: string, color: string): string {
  const highlightedText = text.replace(target, `<span style="color: ${color};">${target}</span>`);
  return highlightedText;
}

const MotionTitleBox = motion(Box);
const MotionDescBox = motion(Box);

const Strategy = ({ headline, sub_headline, strategy_items }: StrategyProps) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const resultText = highlightText(headline, "purposeful strategy", "#5225B5");
  const { ref: titleBoxRef, inView: titleBoxInView } = useInViewOnce(0.1);
  const { ref: descBoxRef, inView: descBoxInView } = useInViewOnce(0.1);

  return (
    <Box sx={{ width: isSmallScreen ? "100%" : "971px", mx: "auto", my: isSmallScreen ? "95px" : "150px", px: isSmallScreen ? "16px" : "0" }}>
      <MotionTitleBox ref={titleBoxRef} {...fadeInUp(titleBoxInView)}>
        <ReddyTypography variant="H2" sx={{ mb: { xs: 1, lg: 2 }, textAlign: isSmallScreen ? "center" : "left" }}>
          {resultText}
        </ReddyTypography>
        <ReddyTypography variant="B2" color="var(--neutral-100)" sx={{ mb: 4, textAlign: "center" }}>
          {sub_headline}
        </ReddyTypography>
      </MotionTitleBox>
      <MotionDescBox ref={descBoxRef} {...fadeInUp(descBoxInView)} className="our-business-strategy-carousel">
        {isSmallScreen ? (
          <ReddyCarousel
            slides={strategy_items.map((card, i) => (
              <Link key={i} href={removeInternalPrefix(card.fields.cta[0].url)} style={{ textDecoration: "none", color: "initial" }}>
                <IconCard
                  revIcon={getRivUrlByIndex(i)}
                  title={card.fields.title}
                  description={card.fields.description}
                  key={i}
                />
              </Link>
            ))}
            loop
            spaceBetween={10}
            slidesPerView={1.5}
            prevRef={undefined}
            nextRef={undefined}
            showPagination={isSmallScreen}
            navigation={false}
          />
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
              },
              gap: "24px",
            }}
          >
            {strategy_items.map((card, index) => (
              <Box key={index}>
                <Link href={removeInternalPrefix(card.fields.cta[0].url)} style={{ textDecoration: "none", color: "initial" }}>
                  <IconCard
                    index={index}
                    revIcon={getRivUrlByIndex(index)}
                    title={card.fields.title}
                    description={card.fields.description}
                  />
                </Link>
              </Box>
            ))}
          </Box>
        )}
      </MotionDescBox>
    </Box>
  );
};

export default Strategy;
