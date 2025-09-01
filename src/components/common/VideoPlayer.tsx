/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import styles from "@/assets/styles/MediaPlayer.module.scss";
import { getFileTypeFromSrc } from "@/utils/getFileType";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { Box } from "@mui/material";
import { motion } from "motion/react";

type MediaPlayerProps = {
  src: string;
  alt?: string;
};

export default function MediaPlayer({ src, alt = "Media content" }: MediaPlayerProps) {

  // const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const type = getFileTypeFromSrc(src);
  const { ref, inView } = useInViewOnce(0.1);

  const MotionBox = motion(Box);

  // const togglePlay = () => {
  //   if (videoRef.current) {
  //     if (isPlaying) {
  //       videoRef.current.pause();
  //     } else {
  //       videoRef.current.play();
  //     }
  //     setIsPlaying((prev) => !prev);
  //   }
  // };

  const handleAnimationEnd = () => {
    if (type === "video" && videoRef.current) {
      videoRef.current.play();
      // setIsPlaying(true);
    }
  };

  return (
    <MotionBox
      ref={ref}
      initial={{ opacity: 0, y: 99 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.44,
        duration: 1,
        ease: [0.2, 0, 0, 1],
      }}
      className={`${styles.mediaWrapper}`}
      // onClick={type === "video" ? togglePlay : undefined}
      onAnimationComplete={handleAnimationEnd}
      style={{ opacity: inView ? 1 : 0 }}
    >
      {type === "video" ? (
        <motion.video
          initial={{ opacity: 0, y: 99, transform: "scale(.8)" }}
          animate={{ opacity: 1, y: 0, transform: "scale(1)" }}
          transition={{
            delay: 0.33,
            duration: 1,
            ease: [0.2, 0, 0, 1],
          }}
          ref={videoRef}
          className={styles.media}
          src={src}
          playsInline
          muted
          loop
        >
          Your browser does not support the video tag.
        </motion.video>
      ) : type === "image" ? (
        <img
          src={src}
          alt={alt}
          className={styles.media}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 60vw"
        />
      ) : (<></>)}
    </MotionBox>
  );
}
