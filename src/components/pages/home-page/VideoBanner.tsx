"use client";

import { Typography, Box } from "@mui/material";
import MediaPlayer from "@/components/common/VideoPlayer";
import data from "@/components/mock-data/home-page";
import { motion } from "motion/react";
import { usePathname } from 'next/navigation';
import { useIsMobile } from "@/lib/hooks/useMobile";


const MotionTitle = motion(Typography);
export interface VideoBannerProps {
  headline: string;
  intro_media?: string;
  video?: string;
}

export default function VideoBanner({ headline, video }: VideoBannerProps) {

  const isHomePage = usePathname() === '/';
  const isMobile = useIsMobile();

  function insertLineBreakAfterSecondWord(input: string): string {
    const htmlTagMatch = input.match(/^<(\w+)([^>]*)>(.*?)<\/\1>$/);

    if (htmlTagMatch) {
      // HTML element found
      const [tag, attrs, innerText] = htmlTagMatch;
      const words = innerText.trim().split(' ');

      if (words.length <= 2) return input;

      const newContent = `${words.slice(0, 2).join(' ')}<br/>${words.slice(2).join(' ')}`;
      return `<${tag}${attrs}>${newContent}</${tag}>`;
    } else {
      // Plain text
      const words = input.trim().split(' ');
      if (words.length <= 2) return input;
      return `${words.slice(0, 2).join(' ')}<br/>${words.slice(2).join(' ')}`;
    }
  }
  const rawInput = headline ?? data.SECTION_1.title; // This could be HTML or plain text
  const formattedText = insertLineBreakAfterSecondWord(rawInput);

  return (
    <Box className="video-banner-section">
      <Box className="main-wrp">
        <Box sx={isMobile ? { display: "flex", flexDirection: "column", alignItems: "anchor-center" } : {}}>
          <MotionTitle
            initial={{ opacity: 0, y: -1, visibility: "hidden" }}
            animate={{ opacity: 1, y: 0, visibility: "visible" }}
            transition={{
              delay: 0.1, // 100ms
              duration: 0.22, // 720ms
              //   ease: [0.2, 0, 0, 1],
            }}
            className="h1 text-primary hero-section-title"
            variant="h1"
            sx={isMobile ? { maxWidth: "250px !important", margin: "0 auto" } : {}}
            dangerouslySetInnerHTML={{ __html: (isMobile && isHomePage) ? formattedText : headline ?? data.SECTION_1.title }}
          />
          <Box className="video-wrp no-cursor rounded-frame-in-mobile">
            {/* <MediaPlayer src={intro_media ?? data.SECTION_1.Image_Video} /> */}
            <MediaPlayer src={video as string} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
