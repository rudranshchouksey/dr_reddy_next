"use client";

import { Typography, Box } from "@mui/material";
import WhistleNumberAnimation from "@/components/common/ui/WhistleNumberAnimation";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import RiveAnimation from "@/components/common/RiveAnimation";
import { useIsMobile } from "@/lib/hooks/useMobile";
import Button from "@/components/common/Button/Button";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
// import { fadeInUp } from "@/lib/constants/animation";
// import Image from "next/image";

type CTA = {
  url: string;
  title: string;
};

type StatItem = {
  type: "stat_items";
  fields: {
    stat_label: string;
    stat_number: string;
    mid_text?: string;
    post_text?: string;
    pre_text?: string;
  };
};

export type SectionData = {
  cta: CTA[];
  headline: string;
  subtitle: string;
  stats: StatItem[];
};

export default function EarthSection({ headline, subtitle, cta, stats }: SectionData) {
  const { ref, inView } = useInViewOnce(0.1);
  const { ref: earthSectionRef, inView: earthSectionInView } = useInViewOnce(0.1);
  const isMobile = useIsMobile();

  return (
    <Box className="earth-section">
      <Typography className="title text-center" variant="h2">
        <div dangerouslySetInnerHTML={{ __html: headline }} />
        {subtitle && <Typography className={`para-5 text-gray`} mt={2} dangerouslySetInnerHTML={{ __html: subtitle }} />}
      </Typography>
      <Box className="lern-more-btn text-center">
        <Button variant="primary_button" href={removeInternalPrefix(cta?.[0].url)}>{cta?.[0].title}</Button>
      </Box>
      <Box className="earth-value" ref={ref}>
        {stats?.map((item, index) => (
          !isMobile && (
            <Box key={index} className={`earth-value-name ${index === 0 ? "first-earth-value-name" : ""}`}>
              <Typography
                variant="h2"
                display={"flex"}
                alignItems={"center"}
                justifyContent={"center"}
                textAlign={"center"}
              >
                {item?.fields?.pre_text as string}
                {inView ? (
                  <WhistleNumberAnimation
                    from={0}
                    to={parseInt(item?.fields?.mid_text as string)}
                    duration={1.25}
                    spaceInRight={item?.fields?.post_text as string}
                  />
                ) : ("0")}
                {item?.fields?.post_text as string}
              </Typography>
              <Typography variant="body1">{item.fields.stat_label}</Typography>
            </Box>
          )
        ))}
        {isMobile && (
          <Box className="earth-value">
            {stats?.map((item, index) => (
              (index === 1) && (
                <Box key={index} className={`earth-value-name ${index === 1 ? "first-earth-value-name" : ""}`}>
                  <Typography
                    variant="h2"
                    display={"flex"}
                    alignItems={"center"}
                    justifyContent={"center"}
                    textAlign={"center"}
                  >
                    {item?.fields?.pre_text as string}
                    {inView ? (
                      <WhistleNumberAnimation
                        from={0}
                        to={parseInt(item?.fields?.mid_text as string)}
                        duration={1.25}
                        spaceInRight={item?.fields?.post_text as string}
                      />
                    ) : ("0")}
                    {item?.fields?.post_text as string}
                  </Typography>
                  <Typography variant="body1">{item.fields.stat_label}</Typography>
                </Box>
              )
            ))}
            {stats?.map((item, index) => (
              (index !== 1) && (
                <Box key={index} className={`earth-value-name`}>
                  <Typography
                    variant="h2"
                    display={"flex"}
                    alignItems={"center"}
                    justifyContent={"center"}
                    textAlign={"center"}
                  >
                    {item?.fields?.pre_text as string}
                    {inView ? (
                      <WhistleNumberAnimation
                        from={0}
                        to={parseInt(item?.fields?.mid_text as string)}
                        duration={1.25}
                        spaceInRight={item?.fields?.post_text as string}
                      />
                    ) : ("0")}
                    {item?.fields?.post_text as string}
                  </Typography>
                  <Typography variant="body1">{item.fields.stat_label}</Typography>
                </Box>
              )
            ))}
          </Box>
        )}
      </Box>
      <Box ref={earthSectionRef} className="earth-img" sx={{ overflow: "hidden", display: "flex", justifyContent: "center" }}>
        <RiveAnimation
          src={"/animations/globe.riv"}
          parentElementStyle={{
            height: isMobile ? 300 : 700,
            width: "100%",
            transform: isMobile ? "" : "scale(1.5) translateY(40px)"
          }}
          childElementStyle={{
            transform: isMobile ? "scale(1.6) translateY(20px)" : ""
          }}
          playMode="inView"
          viewState={earthSectionInView}
        />
        {/* <Box {...fadeInUp(earthSectionInView)} className="globe-image-section" style={{ width: isMobile ? "100%" : "80%", height: "100%" }}>
          <Image src={"/aim_to_touch.png"} alt="globe-image" fill />
        </Box> */}
      </Box>
    </Box>
  );
}
