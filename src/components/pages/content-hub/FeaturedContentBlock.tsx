/* eslint-disable @next/next/no-img-element */
'use client'
import React, { useState } from 'react';
import styles from './FeaturedContentBlock.module.scss';
import { Box, Typography } from "@mui/material";
import Button from '@/components/common/Button/Button';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import TopBanner from '@/components/common/TopBanner';
import { VideoModelDialog } from '@/components/common/Dialog/Dialog';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

export type ContentData = {
  thumbnail: string;
  eyebrow: string;
  card_title: string;
  card_description: string;
  subtitle: string;
  title: string;
  background_video?: string;
};

const AnimatedFeaturedBlock = motion(Box);

const FeaturedContentBlock = ({ thumbnail, eyebrow, card_title, background_video, card_description, subtitle, title }: ContentData) => {
  const [open, setOpen] = useState(false);
  const { ref: blockRef, inView: isBlockInView } = useInViewOnce(0.1);

  return (
    <Box>
      <TopBanner
        title={card_title}
        description={subtitle}
        sx={{ paddingTop: { xs: "48px !important", lg: "48px !important" }, paddingBottom: { xs: "56px !important", lg: "64px !important" } }}
      />
      <AnimatedFeaturedBlock ref={blockRef} {...fadeInUp(isBlockInView)} className={styles.featuredBlock}>
        <div className={styles.imageSection}>
          <img src={thumbnail} alt={card_title} />
          <VideoModelDialog open={open} setOpen={setOpen}>
            <iframe
              className='background-video-iframe'
              src={background_video}
              allowFullScreen={true}
              allow="encrypted-media"
            />
          </VideoModelDialog>
        </div>
        <div className={styles.textSection}>
          <div>
            <h3 className="para-4 text-gray font-weight-400">{eyebrow}</h3>
          </div>
          <Typography variant='h3' className="h3 text-global font-weight-700" sx={{ mt: { xs: 1, lg: 2 } }}>{title}</Typography>
          <Typography variant='body2' className="para-3 text-gray font-weight-400" sx={{ mt: 1 }}>
            {card_description.split('\n').map((line, idx) => (
              <React.Fragment key={idx}>
                {line}
              </React.Fragment>
            ))}
          </Typography>
          <Box mt={{ xs: 3.5, lg: 4 }}>
            <Button
              variant='primary_button'
              startIcon={<PlayCircleOutlineIcon />}
              endIcon={<></>}
              onClick={() => setOpen(true)}
            >
              {"Watch Full Episode"}
            </Button>
          </Box>
        </div>
      </AnimatedFeaturedBlock>
    </Box>
  );
};

export default FeaturedContentBlock;
