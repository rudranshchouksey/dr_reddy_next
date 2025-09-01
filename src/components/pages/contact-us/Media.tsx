import { Avatar, Box, Grid, Typography } from '@mui/material'
import React from 'react'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
import Postenquiry from './Postenquiry';
import Link from 'next/link';
import Callouts from '@/components/common/Headers/Callouts';
import { MediaSection, Miscellaneous, SubTab } from './tabs';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

const MotionMediaTeamSection = motion(Box);
const MotionCalloutSection = motion(Box);

const Media = (props: SubTab) => {

    const section1 = props?.fields?.sections?.[0] as MediaSection;
    const section2 = props?.fields?.sections?.[1] as Miscellaneous;

    const Title = section1.fields.title;
    const Section_1 = section1.fields.media ?? [];
    const Section_2 = section2.fields;

    const { ref: mediaTeamRef, inView: isMediaTeamInView } = useInViewOnce(0.1);
    const { ref: calloutRef, inView: isCalloutInView } = useInViewOnce(0.1);

    return (<div>
        <MotionMediaTeamSection ref={mediaTeamRef} {...fadeInUp(isMediaTeamInView)} className='investor-relation media-relation tabs-mobile-spacing'>
            <Typography variant='h2' className='h2 text-global'>{Title}</Typography>
            <Grid container spacing={2} justifyContent='space-between'>
                {Section_1?.map((ele, key: number) => (
                    <Grid key={key} size={{ lg: 6, xs: 12 }}>
                        <Box className='investor-profile-card' sx={{ flexDirection: { xs: "column", lg: "unset" }, alignItems: { xs: "start !important", lg: "unset" } }}>
                            <Avatar
                                alt={ele?.fields?.name}
                                src={ele?.fields?.image}
                                sx={{
                                    width: { xs: 80, md: 140 },
                                    height: { xs: 80, md: 140 }
                                }}
                            />
                            <Box className='investor-profile-detail'>
                                <Typography variant='h3' className='text-global para-1'>{ele?.fields?.name}</Typography>
                                <Typography className='text-gray para-3'>{ele?.fields?.designation}</Typography>
                                <Box className='investor-realations-team'>
                                    {ele?.fields?.phone && (
                                        <Link href={`tel:${ele?.fields?.phone ?? ""}`} className='para-3 text-primary'>
                                            <CallOutlinedIcon />
                                            <span>{ele?.fields?.phone}</span>
                                        </Link>
                                    )}
                                    {ele?.fields?.email && (
                                        <Link href={`mailto:${ele?.fields?.email ?? ""}`} className='para-3 text-primary'>
                                            <EmailOutlinedIcon />
                                            <span>{ele?.fields?.email}</span>
                                        </Link>
                                    )}
                                </Box>
                            </Box>
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </MotionMediaTeamSection>

        <MotionCalloutSection ref={calloutRef} {...fadeInUp(isCalloutInView)} className='my-200'>
            <Callouts
                variant="desktop_callout_purple"
                imageSrc={Section_2?.logo_url as string}
                title={Section_2?.title as string}
                subTitle={Section_2?.description as string}
                buttonText={Section_2?.button_text as string}
                buttonLink={Section_2?.button_link as string}
            />
        </MotionCalloutSection>

        <Postenquiry />
    </div>);
}

export default Media
