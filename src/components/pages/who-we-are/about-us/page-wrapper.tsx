"use client";

/* eslint-disable @next/next/no-img-element */
import React, { Ref, useEffect, useRef, useState } from "react";
import {
  Box,
  Grid,
  Skeleton,
  Typography,
} from "@mui/material";
import LeadersBanner from "../../home-page/LeadersBanner";
import "./Style.scss";
import "../../../../assets/styles/style.scss";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CardComponent from "@/components/common/ui/Cards";
import Slider from "react-slick";
import Button from "@/components/common/Button/Button";
import FooterCard from "@/components/common/Headers/FooterCard";
import { motion, useAnimation } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { removeInternalPrefix } from "@/utils/normalizeUrls";
import CustomAccordion from "@/components/common/Accordion/Accordion";
// import MediaPlayer from "@/components/common/VideoPlayer";
import { fadeInUp } from "@/lib/constants/animation";
import { useIsMobile } from "@/lib/hooks/useMobile";
import { useMobileProps } from "@/lib/hooks/getMobileProps";
import PageHeader from "@/components/common/Headers/PageHeader";
import MediaPlayer from "@/components/common/VideoPlayer";
// import BcBackgroundIframe from "@/components/BcBackgroundIframe";
// import { getQueryParamValue } from "@/utils/paraFuncts";

export type AboutIntroSectionProps = {
  headline: string;
  sub_headline: string;
  video: string;
};
export const AboutIntroSection: React.FC<AboutIntroSectionProps> = ({ headline, sub_headline, video }) => {
  return (<>
    <Box className="top-banner-section-style">
      <PageHeader
        header_type="desktop_main_left_aligned"
        containerClass="main-wrp no-padding"
        heroHeading={headline}
        subtitle={sub_headline}
      />
    </Box>
    <div className="global-tab">
      <Box className="video-section no-cursor">
        <MediaPlayer src={video as string} />
      </Box>
    </div>
  </>);
};


export type CompanyValuesSectionProps = {
  title: string;
  subtitle: string;
};
const MotionTitle = motion('h2');
const MotionSubTitle = motion('h4');
export const CompanyValuesSection: React.FC<CompanyValuesSectionProps> = ({ title, subtitle }) => {

  const { ref: titleRef, inView: titleInView } = useInViewOnce(0.1);
  const { ref: subTitleRef, inView: subTitleInView } = useInViewOnce(0.1);

  return (<>
    <div className="main-wrp detail-text-section">
      <MotionTitle ref={titleRef as Ref<HTMLHeadingElement>} {...fadeInUp(titleInView)} className="text-primary h2 font-weight-400" dangerouslySetInnerHTML={{ __html: title }} />
      <MotionSubTitle ref={subTitleRef as Ref<HTMLHeadingElement>} {...fadeInUp(subTitleInView)} className="text-gray h4 font-weight-400" dangerouslySetInnerHTML={{ __html: subtitle }} />
    </div>
  </>);
};


export interface EuropeanRepresentativeCard {
  type: "european_representatives_cards";
  fields: {
    icon: string;
    subtitle: string;
    title: string;
    identifier: string;
  };
};
export type CoreValuesSectionProps = {
  title: string;
  subtitle: string;
  card_details: EuropeanRepresentativeCard[];
};
const MotionTitleBox = motion(Box);
const MotionGridBox = motion(Grid);
export const CoreValuesSection: React.FC<CoreValuesSectionProps> = ({ title, subtitle, card_details }) => {

  const { ref: boxRef, inView: boxInView } = useInViewOnce(0.1);
  const { ref: gridBoxRef, inView: gridBoxInView } = useInViewOnce(0.1);
  const { ref: mobileBoxRef, inView: mobileBoxInView } = useInViewOnce(0.1);
  const containRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containRef.current;
    const cursor = document.querySelector(".blob") as HTMLElement;

    const handleMouseMove = (e: MouseEvent) => {
      if (cursor && container) {
        cursor.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`;
      }
    };

    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, []);

  return (<>
    <Box ref={containRef} className="main-wrp our-values-information-container" paddingTop={{ xs: "75px", lg: "150px" }}>
      <div className="blob" />
      <MotionTitleBox ref={boxRef as Ref<HTMLHeadingElement>} {...fadeInUp(boxInView)} className="our-values-box">
        <h2 className="text-secondary h2 font-weight-400" dangerouslySetInnerHTML={{ __html: title }} />
        <p className="text-gray para-2 font-weight-400" dangerouslySetInnerHTML={{ __html: subtitle }} />
      </MotionTitleBox>
      <MotionGridBox ref={gridBoxRef as Ref<HTMLHeadingElement>} {...fadeInUp(gridBoxInView)} className="our-values-information show-only-in-desktop" container spacing={5} justifyContent="center">
        {card_details.map((ele, key) => (
          <Grid key={key} size={{ lg: 3, xs: 12 }} className="our-values-card-container">
            <Box className={`our-values-card ${[0, 2, 4, 5].includes(key) ? "is-bar" : ""}`}>
              <Box className="image-container">
                <img src={ele.fields.icon} alt="valuesicon" />
              </Box>
              <Box>
                <Typography variant="h3">{ele.fields.title}</Typography>
                <Typography>{ele.fields.subtitle}</Typography>
              </Box>
            </Box>
          </Grid>
        ))}
      </MotionGridBox>
    </Box>
    <MotionTitleBox ref={mobileBoxRef as Ref<HTMLHeadingElement>} {...fadeInUp(mobileBoxInView)} className="show-only-in-mobile">
      {card_details.map((ele, index) => (
        <CustomAccordion
          key={index}
          accordionTitle={() => (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box sx={{ width: 24, height: 24 }}>
                <img src={ele.fields.icon} alt={`${ele.fields.subtitle} Image`} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              </Box>
              <Typography className={`para-1 text-secondary font-weight-400`} component="p">{ele.fields.title}</Typography>
            </Box>
          )}
          accordionBody={<>
            <Typography className="para-2 font-weight-400">{ele.fields.subtitle}</Typography>
          </>}
          sx={{
            "&.MuiPaper-root": {
              backgroundColor: "transparent !important",
            }
          }}
        />
      ))}
    </MotionTitleBox>
  </>);
};


const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.5,
    },
  },
};
const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};
const titleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};
export type VideoArticleCard = {
  type: "video_article_cards";
  fields: {
    subtitle: string;
    video_image?: string;
    identifier: string;
  };
};
export type PromisesSectionProps = {
  title: string;
  description: string;
  video_article_cards: VideoArticleCard[];
};
export const PromisesSection: React.FC<PromisesSectionProps> = ({ title, description, video_article_cards }) => {
  const controls = useAnimation();
  const { ref, inView } = useInViewOnce(0.2);

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [inView, controls]);

  const settings = {
    dots: true,
    arrows: false,
    variableWidth: true,
    slidesToShow: 1.05,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 1.05,
        },
      }
    ],
  };

  return (
    <Box className="promises-section global-padding" ref={ref}>
      {/* Title and Description */}
      <motion.div
        className="promises-title main-wrp"
        initial="hidden"
        animate={controls}
        variants={titleVariants}
      >
        <h2 className="text-global h2 font-weight-400" dangerouslySetInnerHTML={{ __html: title }} />
        <p className="text-global para-2 font-weight-400" style={{ maxWidth: 993 }} dangerouslySetInnerHTML={{ __html: description }} />
      </motion.div>

      {/* Grid section */}
      <motion.div
        className="main-wrp show-only-in-desktop"
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <Grid container spacing={2}>
          {video_article_cards?.map((card, index) => (
            <Grid key={index} size={{ lg: index < 2 ? (index === 0 ? 7 : 5) : 4, sm: 12 }}>
              <motion.div variants={itemVariants}>
                <Box className="our-patient-card">
                  <img src={card.fields.video_image} alt="img" />
                  <p
                    className="text-white para-1 font-weight-400"
                    dangerouslySetInnerHTML={{ __html: card.fields.subtitle }}
                  />
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </motion.div>

      {/* Slider for mobile view - no change */}
      <Box className="show-only-in-mobile">
        <Box className='slider-wrp'>
          <Box className='slider-box'>
            <Slider {...settings}>
              {video_article_cards.map((card, index) => (
                <Box key={index} className='slider-item' ml={2}>
                  <Box sx={{ minWidth: "100%", borderRadius: 0.5, position: "relative" }}>
                    <Box className="our-patient-card">
                      <img src={card.fields.video_image} alt="img" style={{ height: "100%", width: "100%", objectFit: "cover" }} />
                    </Box>
                    <Box position={"absolute"} bottom={0} left={0} width={"100%"}>
                      <Typography variant="body1" className="text-white para-1 font-weight-400" sx={{ p: 2 }} dangerouslySetInnerHTML={{ __html: card.fields.subtitle }} />
                    </Box>
                  </Box>
                </Box>
              )) ?? []}
            </Slider>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};


export interface LeadershipInsightSectionProps {
  author_info: string;
  description: string;
  eyebrow: string;
  headline: string;
  headline_description: string;
  video: string;
  background_video: string;
};
const MotionHeadlineBox = motion(Box);
export const LeadershipInsightSection: React.FC<LeadershipInsightSectionProps> = ({ headline, headline_description, eyebrow, description, author_info, video, background_video }) => {

  const { ref: headlineBoxRef, inView: headlineBoxInView } = useInViewOnce(0.1);

  return (<>
    <Box className="empathy-dynamism-section">
      <Box className="main-wrp">
        <MotionHeadlineBox ref={headlineBoxRef as Ref<HTMLHeadingElement>} {...fadeInUp(headlineBoxInView)} className="promises-title empathic-dynamos">
          <h2 dangerouslySetInnerHTML={{ __html: headline }} />
          <p className="para-2 text-global font-weight-400" dangerouslySetInnerHTML={{ __html: headline_description }} />
        </MotionHeadlineBox>
      </Box>
      <LeadersBanner
        headline={eyebrow}
        description={description}
        author_info={author_info}
        video={video}
        background_video={background_video}
      />
    </Box>
  </>);
};


export interface OurBusinessesSectionProps {
  title: string;
  description: string;
  button_text: string;
  button_link: string;
};
const MotionOurBusinessesSectionBox = motion(Box);
export const OurBusinessesSection: React.FC<OurBusinessesSectionProps> = ({ title, description, button_text, button_link }) => {

  const { ref: sectionBoxRef, inView: sectionBoxInView } = useInViewOnce(0.1);

  return (<MotionOurBusinessesSectionBox ref={sectionBoxRef as Ref<HTMLHeadingElement>} {...fadeInUp(sectionBoxInView)}>
    <CardComponent
      title={title}
      subTitle={description}
      btnText={button_text}
      link={button_link}
      variant="banner_card"
    />
  </MotionOurBusinessesSectionBox>);
};


export interface LeadersInspirationSectionProps {
  author_info: string;
  cta: {
    url: string;
    title: string;
  }[];
  description: string;
  headline: string;
  image: string;
  video: string;
  background_video: string
};
const MotionLeadersInspirationHeadelineSectionBox = motion(Box);
export const LeadersInspirationSection: React.FC<LeadersInspirationSectionProps> = ({ image, video, background_video, headline, description, author_info, cta }) => {

  const { ref: headelineSectionBoxRef, inView: headelineSectionBoxInView } = useInViewOnce(0.1);
  const linkProps = useMobileProps({ href: removeInternalPrefix(cta[0].url) });

  return (<>
    <Box className="global-padding">
      <Box className="main-wrp">
        <MotionLeadersInspirationHeadelineSectionBox ref={headelineSectionBoxRef as Ref<HTMLHeadingElement>} {...fadeInUp(headelineSectionBoxInView)} className="about-our-leader-section ">
          <Box className="leader-title" {...linkProps}>
            <h2 className="text-global h2 font-weight-400" dangerouslySetInnerHTML={{ __html: headline }} />
            <ArrowForwardIosIcon />
          </Box>
          <Box className="lern-more-btn slider-btn-desktop">
            <Button variant="primary_button" href={removeInternalPrefix(cta[0].url)} hideOnMobile>{cta[0].title}</Button>
          </Box>
        </MotionLeadersInspirationHeadelineSectionBox>
      </Box>
      <Box className="about-leader-video leaders-description-color-white">
        <LeadersBanner
          description={description}
          author_info={author_info}
          video={image ?? video}
          background_video={background_video}
          rounded={true}
        />
      </Box>
    </Box>
  </>);
};


type CallToAction = {
  url: string;
  title: string;
};

type SliderItemData = {
  button_link: string;
  button_text: string;
  thumbnail: string;
  title: string;
  identifier: string;
};

type SliderItem = {
  type: "slider_items";
  fields: SliderItemData;
};

export interface LatestNewsSectionProps {
  cta: CallToAction[];
  title: string;
  headline: string;
  slider_items: SliderItem[];
  space_on_top: boolean;
}

export type NewsArticle = {
  uuid: string;
  nid: string;
  title: string;
  field_content: string;
  field_date_and_time: string;
  field_thumbnail_image: string;
  field_source_name: string;
  link: string;
  image: string;
};

type NewsCardProps = {
  item: NewsArticle;
  isLastItem: boolean;
  isMobileView: boolean;
  cardIndex: number;
};

const AnimatedHeadlineSection = motion(Box);
const AnimatedGridSection = motion(Grid);

const NewsCard: React.FC<NewsCardProps> = ({ item, isLastItem, isMobileView, cardIndex }) => {
  const articleUrl = item.link ?? `/detail-news?1#${item.uuid}`;

  const linkProps = useMobileProps({
    href: articleUrl,
    target: "_blank",
    sx: { display: "flex", flexDirection: "column", ...(isLastItem ? { borderBottom: "0px !important" } : {}) },
  });

  return (
    <Box
      className="news-team-card"
      {...linkProps}
    >
      <Box className={`news-team-img-container ${cardIndex > 0 ? "news-team-hide-img" : ""}`}>
        <img src={item.image || "/dummy.png"} alt="news-thumbnail" loading="lazy" />
      </Box>
      <Box className="news-team-card-content">
        <Typography
          variant="h3"
          className={`para-1 font-weight-700 ${isMobileView ? "text-global" : "text-secondary"}`}
        >
          {item.title}
          <ArrowForwardIcon className="mobile-link-arrow text-global" />
        </Typography>
        {!isMobileView && (<Button variant="link_cta" href={articleUrl} openInNewTab hideOnMobile>Read More</Button>)}
      </Box>
    </Box>
  );
};

export const LatestNewsSection: React.FC<LatestNewsSectionProps> = ({ headline, title, cta, space_on_top = false }) => {
  const { ref: headlineRef, inView: headlineInView } = useInViewOnce(0.1);
  const { ref: gridRef, inView: gridInView } = useInViewOnce(0.1);
  const isMobileView = useIsMobile();

  const linkToCtaPage = removeInternalPrefix(cta?.[0]?.url);
  const ctaTitle = cta?.[0]?.title;

  const ctaLinkProps = useMobileProps({
    href: linkToCtaPage,
    sx: { display: "flex", alignItems: "center" },
  });

  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadNewsArticles = async () => {
      setIsLoading(true);
      try {
        let collectedData: NewsArticle[] = [];
        let yearsList: string[] = [];
        let yearIndex = 0;

        // First API call without a year filter (or latest year filter)
        const firstApiEndpoint = `api/content-listing?type=pressreleases`;

        const firstResponse = await fetch(
          `/api/server-api-call?apiEndpoint=${encodeURIComponent(firstApiEndpoint)}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            cache: "no-store",
          }
        );

        const firstResult = await firstResponse.json();
        const firstRecords = firstResult.data || [];
        collectedData = [...collectedData, ...firstRecords];

        // Store all possible years from the first response
        yearsList = firstResult.available_years || [];
        yearIndex = 1;

        // Keep fetching until we have at least 3 records or run out of years
        while (collectedData.length < 3 && yearIndex < yearsList.length) {
          const apiEndpoint = `api/content-listing?type=pressreleases&year=${yearsList[yearIndex]}`;
          const response = await fetch(
            `/api/server-api-call?apiEndpoint=${encodeURIComponent(apiEndpoint)}`,
            {
              method: "GET",
              headers: { "Content-Type": "application/json" },
              cache: "no-store",
            }
          );

          const result = await response.json();
          const newRecords = result.data || [];
          collectedData = [...collectedData, ...newRecords];

          yearIndex++;
        }

        // Only keep the latest 3 records
        const topThreeArticles = collectedData.slice(0, 3);
        setNewsArticles(topThreeArticles);
      } catch (error) {
        console.error("Error fetching news articles:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadNewsArticles();
  }, []);

  return (
    <Box className="main-wrp latest-news-section" sx={space_on_top ? { mt: { xs: "95px", lg: "50px !important" } } : {}}>
      <AnimatedHeadlineSection
        ref={headlineRef as Ref<HTMLHeadingElement>}
        {...fadeInUp(headlineInView)}
        className="about-our-leader-section"
      >
        <Box className="leader-title" {...ctaLinkProps}>
          <h2
            className={`${isMobileView ? "text-primary" : "text-global"} h2 font-weight-400`}
            dangerouslySetInnerHTML={{ __html: headline ?? title }}
          />
          <ArrowForwardIosIcon />
        </Box>
        <Box className="lern-more-btn slider-btn-desktop">
          <Button variant="primary_button" hideOnMobile href={linkToCtaPage}>
            {ctaTitle}
          </Button>
        </Box>
      </AnimatedHeadlineSection>

      <AnimatedGridSection
        ref={gridRef as Ref<HTMLHeadingElement>}
        {...fadeInUp(gridInView)}
        container
        spacing={3}
      >
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Grid key={i} size={{ lg: 4 }}>
              <Skeleton variant="rounded" sx={{ borderRadius: 1.5 }} width="100%" height={250} />
            </Grid>
          ))
        ) : (
          newsArticles.map((article, index) => (
            <Grid key={index} size={{ sm: 4, md: 4, lg: 4 }}>
              <NewsCard
                cardIndex={index}
                item={article}
                isLastItem={index === (newsArticles.length - 1)}
                isMobileView={isMobileView}
              />
            </Grid>
          ))
        )}
      </AnimatedGridSection>
    </Box>
  );
};


export interface JoinOurMissionBannerProps {
  title: string;
  description: string;
  button_text: string;
  button_link: string;
};
const MotionJoinOurMissionBannerBox = motion(Box);
export const JoinOurMissionBanner: React.FC<JoinOurMissionBannerProps> = ({ title, description, button_text, button_link }) => {

  const { ref: boxRef, inView: boxInView } = useInViewOnce(0.1);

  return (<>
    <MotionJoinOurMissionBannerBox ref={boxRef as Ref<HTMLHeadingElement>} {...fadeInUp(boxInView)}>
      <FooterCard>
        <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center" }}>
          <Typography variant='h2' className='h2 text-global font-weight-400' sx={{ mb: 1.5 }}>{title}</Typography>
          <Typography className='text-gray para-1 font-weight-400'>{description}</Typography>

          <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 5 }}>
            <Button variant="primary_button" href={button_link}>{button_text}</Button>
          </Box>
        </Box>
      </FooterCard>
    </MotionJoinOurMissionBannerBox>
  </>);
};