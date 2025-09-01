/* eslint-disable @next/next/no-img-element */
import React, { Ref, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { ChevronDown, ChevronUp } from "lucide-react";
import PlayButton from '@/components/common/Button/PlayButton';
import Button from '@/components/common/Button/Button';
import { TabSection } from './page-wrapper';
import { removeInternalPrefix } from '@/utils/normalizeUrls';
import { VideoModelDialog } from '@/components/common/Dialog/Dialog';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

const MotionLectureCardBox = motion(Box);

const truncateHTML = (html: string, wordLimit: number): string => {
  const div = document.createElement("div");
  div.innerHTML = html;
  const text = div.textContent || div.innerText || "";
  const words = text.trim().split(/\s+/).slice(0, wordLimit).join(" ");
  return `${words}...`;
};

const MemorialLecture = ({ fields }: TabSection) => {
  const [isVideoDialogOpen, setIsVideoDialogOpen] = useState(false);
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false); // Local toggle state

  const { ref: lectureCardRef, inView: lectureCardInView } = useInViewOnce(0.1);

  const openVideoModal = (videoUrl: string) => {
    setActiveVideoUrl(videoUrl);
    setIsVideoDialogOpen(true);
  };

  return (
    <>
      <MotionLectureCardBox
        ref={lectureCardRef as Ref<HTMLHeadingElement>}
        {...fadeInUp(lectureCardInView)}
        className="memorial-lecture-section"
      >
        <Typography className="para-1 font-weight-700 date-format global-tab tabs-mobile-spacing">
          {fields.date}
        </Typography>

        <Typography variant="h3" className="h3 text-global global-tab tabs-mobile-spacing">
          {fields.title}
        </Typography>

        <Box className="memorial-lecture-video">
          <img src={fields.thumbnail} alt="lecture_banner_image" />
          <Box className="lecture-video-title">
            <PlayButton
              sx={{ mb: { xs: 1.5, lg: 3 } }}
              onClick={() => openVideoModal(fields?.background_video)}
            />
            <Typography component="span" className="para-4">{fields.eyebrow}</Typography>
            <Typography className="para-1 text-white">{fields.author_info}</Typography>
          </Box>
        </Box>

        <Box className="memorial-lecture-information global-tab tabs-mobile-spacing">
          <Box className="first-box">
            <div
              className="para-2"
              dangerouslySetInnerHTML={{
                __html: isExpanded
                  ? (fields.description as string)
                  : truncateHTML(fields.description as string, 100),
              }}
            />
          </Box>
          <Box className="second-box">
            {fields?.ctas?.map((btn, index) => (
              <Button
                key={index}
                variant={index === 0 ? "primary_button" : "link_cta"}
                sx={{ minWidth: "max-content" }}
                endIcon={<></>}
                href={removeInternalPrefix(btn?.url)}
                openInNewTab
              >
                {btn?.title}
              </Button>
            ))}
          </Box>
        </Box>

        <Box className="global-tab tabs-mobile-spacing" mt={2}>
          <Button
            variant="link_cta"
            sx={{ minWidth: "max-content" }}
            endIcon={isExpanded ? <ChevronUp /> : <ChevronDown />}
            onClick={() => setIsExpanded((prev) => !prev)}
          >
            {isExpanded ? "Show Less" : "More Details"}
          </Button>
        </Box>
      </MotionLectureCardBox>

      <VideoModelDialog open={isVideoDialogOpen} setOpen={setIsVideoDialogOpen}>
        <iframe
          className="background-video-iframe"
          src={activeVideoUrl as string}
          allowFullScreen={true}
          allow="encrypted-media"
        />
      </VideoModelDialog>
    </>
  );
};

export default MemorialLecture;