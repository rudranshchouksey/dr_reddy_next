import { Avatar, Box, Grid, Typography } from '@mui/material'
import React from 'react'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
import Postenquiry from './Postenquiry';
import Link from 'next/link';
import Callouts from '@/components/common/Headers/Callouts';
import { InvestorSection, Miscellaneous, SubTab } from './tabs';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/constants/animation';

// Animated motion components
const MotionRetailInvestorSection = motion(Box);
const MotionTeamSection = motion(Box);
const MotionCalloutSection = motion(Box);

const Investor = (props: SubTab) => {

    const Section_1 = props?.fields?.sections?.[0]?.fields as InvestorSection['fields'];
    const Section_2 = props?.fields?.sections?.[1]?.fields as InvestorSection['fields'];
    const Section_3 = props?.fields?.sections?.[2]?.fields as Miscellaneous['fields'];

    const { ref: retailSectionRef, inView: isRetailSectionInView } = useInViewOnce(0.1);
    const { ref: teamSectionRef, inView: isTeamSectionInView } = useInViewOnce(0.1);
    const { ref: calloutSectionRef, inView: isCalloutSectionInView } = useInViewOnce(0.1);

    return (<div>

        <MotionRetailInvestorSection ref={retailSectionRef} {...fadeInUp(isRetailSectionInView)} className='investor-relation-card tabs-mobile-spacing'>
            <h2 className='h2 text-global font-weight-400' dangerouslySetInnerHTML={{ __html: Section_1?.title as string }} />
            <Box className='retail-investors-card'>
                <Typography className='h4 text-global' variant='h4'>{Section_1?.retail_section?.[0]?.fields?.title}</Typography>
                <Typography className='para-2 text-gray'>{Section_1?.retail_section?.[0]?.fields?.description}</Typography>
                <Link href={`mailto:${Section_1?.retail_section?.[0]?.fields?.email ?? ""}`} className='para-3 text-primary'>
                    <EmailOutlinedIcon />
                    <span>{Section_1?.retail_section?.[0]?.fields?.email}</span>
                </Link>
            </Box>
        </MotionRetailInvestorSection>

        <MotionTeamSection ref={teamSectionRef} {...fadeInUp(isTeamSectionInView)} className='investor-relation tabs-mobile-spacing'>
            <Typography variant='h2' className='h2 text-global'>{Section_2?.title}</Typography>
            <Grid container spacing={2} justifyContent='space-between'>
                {Section_2?.team?.map((profile, index: number) => (
                    <Grid key={index} size={{ lg: 6, xs: 12 }}>
                        <Box className='investor-profile-card' sx={{ flexDirection: { xs: "column", lg: "unset" }, alignItems: { xs: "start !important", lg: "unset" } }}>
                            <Avatar
                                alt={profile?.fields?.name}
                                src={profile?.fields?.image}
                                sx={{
                                    width: { xs: 80, md: 140 },
                                    height: { xs: 80, md: 140 }
                                }}
                            />
                            <Box className='investor-profile-detail'>
                                <Typography variant='h3' className='text-global para-1'>{profile?.fields?.name}</Typography>
                                <Typography className='text-gray para-3'>{profile?.fields?.designation}</Typography>
                                <Box className='investor-realations-team'>
                                    {profile?.fields?.phone && (
                                        <Link href={`tel:${profile?.fields?.phone ?? ""}`} className='para-3 text-primary'>
                                            <CallOutlinedIcon />
                                            <span>{profile?.fields?.phone}</span>
                                        </Link>
                                    )}
                                    {profile?.fields?.email && (
                                        <Link href={`mailto:${profile?.fields?.email ?? ""}`} className='para-3 text-primary'>
                                            <EmailOutlinedIcon />
                                            <span>{profile?.fields?.email}</span>
                                        </Link>
                                    )}
                                </Box>
                            </Box>
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </MotionTeamSection>

        {/* for investor section */}
        <MotionCalloutSection ref={calloutSectionRef} {...fadeInUp(isCalloutSectionInView)} className='my-200'>
            <Callouts
                variant="desktop_callout_purple"
                imageSrc={Section_3?.logo_url as string}
                title={Section_3?.title}
                subTitle={Section_3?.description}
                buttonText={Section_3?.button_text as string}
                buttonLink={Section_3?.button_link as string}
            />
        </MotionCalloutSection>

        {/* contact us enquiry form */}
        <Postenquiry />

    </div>);
}

export default Investor
