import { Box, Typography } from '@mui/material'
import React from 'react'
import Postenquiry from './Postenquiry'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Button from '@/components/common/Button/Button'
import Callouts from '@/components/common/Headers/Callouts'
import { Miscellaneous, PartnersSection, SubTab } from './tabs'
import { motion } from 'framer-motion'
import { useInViewOnce } from '@/lib/hooks/useInViewOnce'
import { fadeInUp } from '@/lib/constants/animation'

const MotionPartnerSection = motion(Box);
const MotionCalloutSection = motion(Box);

const Potentialpartner = (props: SubTab) => {

  const section1 = props?.fields?.sections?.[0] as PartnersSection;
  const section2 = props?.fields?.sections?.[1] as Miscellaneous;

  const TITLE = section1.fields.title;
  const Section_1 = section1.fields.partner ?? [];
  const Section_2 = section2;

  const { ref: partnerSectionRef, inView: isPartnerSectionInView } = useInViewOnce(0.1);
  const { ref: calloutSectionRef, inView: isCalloutSectionInView } = useInViewOnce(0.1);

  return (<div>
    <MotionPartnerSection ref={partnerSectionRef} {...fadeInUp(isPartnerSectionInView)} className='potential-partner tabs-mobile-spacing'>
      <Typography variant='h2' className='h2 text-global'>{TITLE}</Typography>
      <Box className='investor-relation-card business-partner-card'>
        {Section_1.map((ele, index: number) => (
          <Box key={index} className='business-partner-informaton'>
            <Typography className='h4 text-global' variant='h4'>{ele?.fields?.title}</Typography>
            <Typography className='para-2 text-gray' dangerouslySetInnerHTML={{ __html: ele?.fields?.description }} />
            <Button
              variant="primary_button"
              endIcon={<ArrowForwardIcon />}
              href={ele?.fields?.button_link}
            >
              {ele?.fields?.button_text}
            </Button>
          </Box>
        ))}
      </Box>
    </MotionPartnerSection>

    {/* for investor section */}
    <MotionCalloutSection ref={calloutSectionRef} {...fadeInUp(isCalloutSectionInView)} className='my-200'>
      <Callouts
        variant="desktop_callout_purple"
        imageSrc={Section_2?.fields?.logo_url as string}
        title={Section_2?.fields?.title as string}
        subTitle={Section_2?.fields?.description as string}
        buttonText={Section_2?.fields?.button_text as string}
        buttonLink={Section_2?.fields?.button_link as string}
      />
    </MotionCalloutSection>

    <Postenquiry />
  </div>);
}

export default Potentialpartner
