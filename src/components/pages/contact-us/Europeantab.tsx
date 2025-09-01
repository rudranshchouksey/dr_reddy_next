import { Box, Typography } from '@mui/material';
import React from 'react';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import Postenquiry from './Postenquiry';
import { EuropeanRepresentatives, SubTab } from './tabs';
import Button from '@/components/common/Button/Button';
import { removeInternalPrefix } from '@/utils/normalizeUrls';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

const MotionIntroSection = motion(Box);
const MotionCardSection = motion(Box);
const MotionLocationSection = motion(Box);

const Europeantab = (props: SubTab) => {

  const section = props.fields.sections[0] as EuropeanRepresentatives;
  const fields = section.fields;

  const title = fields.title;
  const subtitle = fields.subtitle;
  const card = fields.card_details?.[0]?.fields;

  const { ref: introRef, inView: isIntroInView } = useInViewOnce(0.1);
  const { ref: cardRef, inView: isCardInView } = useInViewOnce(0.1);
  const { ref: locationRef, inView: isLocationInView } = useInViewOnce(0.1);

  return (<div>

    <MotionIntroSection ref={introRef} {...fadeInUp(isIntroInView)} className='data-protection-title tabs-mobile-spacing'>
      <Typography variant='h2' className='h2 text-global'>
        {title}
      </Typography>
      <Typography className='para-2 text-gray'>
        {subtitle}
      </Typography>
    </MotionIntroSection>

    <MotionCardSection ref={cardRef} {...fadeInUp(isCardInView)} className='gdpr-card-content tabs-mobile-spacing'>
      <Typography variant='h4' className='h4 text-global'>
        {card?.title ?? ''}
      </Typography>
      <Typography className='para-1 text-global'>
        {card?.subtitle ?? ''}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, marginTop: 2 }}>
        <Button
          variant='link_cta'
          endIcon={<ArrowOutwardIcon />}
          href={removeInternalPrefix(card?.cta?.[0]?.url)}
          openInNewTab
        >
          {card?.cta?.[0]?.title}
        </Button>
      </Box>
    </MotionCardSection>

    <MotionLocationSection ref={locationRef} {...fadeInUp(isLocationInView)} className='gdpr-location tabs-mobile-spacing'>
      <Typography variant='h4' className='para-1 text-global'>
        {card?.title_1 ?? ''}
      </Typography>
      <Typography className='text-gray para-2'>
        {card?.desc_1 ?? ''}
      </Typography>
    </MotionLocationSection>

    <Postenquiry />

  </div>);
};

export default Europeantab;
