/* eslint-disable @next/next/no-img-element */
import React, { Ref } from 'react'
import { Box, Grid, Typography } from '@mui/material'
import { FounderTab } from './page-wrapper'
import InfoBannerBox from '@/components/common/ui/InfoBannerBox'
import './Aboutfounder.scss'
import { motion } from 'framer-motion'
import { fadeInUp } from '@/lib/constants/animation'
import { useInViewOnce } from '@/lib/hooks/useInViewOnce'

// Motion components
const MotionIntroBannerSection = motion(Box);
const MotionFounderStorySection = motion(Box);
const MotionEducationSection = motion(Grid);
const MotionFirstFoundationTextSection = motion(Box);
const MotionFirstFoundationImageSection = motion(Box);
const MotionPhilanthropicSection = motion(Box);
const MotionPassingTorchSection = motion(Box);

const AboutFounder = ({ fields }: FounderTab) => {
    const { ref: introBannerRef, inView: introBannerInView } = useInViewOnce(0.1);
    const { ref: storyRef, inView: storyInView } = useInViewOnce(0.1);
    const { ref: educationRef, inView: educationInView } = useInViewOnce(0.1);
    const { ref: foundationTextRef, inView: foundationTextInView } = useInViewOnce(0.1);
    const { ref: foundationImageRef, inView: foundationImageInView } = useInViewOnce(0.1);
    const { ref: philanthropicRef, inView: philanthropicInView } = useInViewOnce(0.1);
    const { ref: passingTorchRef, inView: passingTorchInView } = useInViewOnce(0.1);

    return (
        <div className=''>
            <MotionIntroBannerSection
                ref={introBannerRef as Ref<HTMLHeadingElement>}
                {...fadeInUp(introBannerInView)}
                className="global-tab tabs-mobile-spacing about-the-leader-banner"
            >
                <InfoBannerBox
                    subTitle={fields?.tab_section?.[0]?.fields?.description}
                    desc={fields?.tab_section?.[0]?.fields?.author_info}
                    imageSrc={fields?.tab_section?.[0]?.fields?.thumbnail as string}
                    variant="v1"
                />
            </MotionIntroBannerSection>

            <MotionFounderStorySection
                ref={storyRef as Ref<HTMLHeadingElement>}
                {...fadeInUp(storyInView)}
                className='founder-story global-tab tabs-mobile-spacing'
            >
                <Typography
                    className='para-2 text-global font-weight-400'
                    dangerouslySetInnerHTML={{ __html: fields?.tab_section?.[1]?.fields?.description as string }}
                />
            </MotionFounderStorySection>

            {/* Education */}
            <MotionEducationSection
                ref={educationRef as Ref<HTMLHeadingElement>}
                {...fadeInUp(educationInView)}
                className="global-tab tabs-mobile-spacing"
                container
                rowSpacing={{ xs: 3, xl: 7 }}
                columnSpacing={{ lg: 7, xs: 0 }}
                // alignItems='center'
            >
                <Grid size={{ lg: 6, xs: 12 }}>
                    <Box className='founder-education-img'>
                        <img
                            src={fields?.tab_section?.[2]?.fields?.thumbnail}
                            alt={`${fields?.tab_section?.[2]?.fields?.title} image`}
                        />
                    </Box>
                </Grid>
                <Grid size={{ lg: 6, xs: 12 }}>
                    <Box className='founder-education-information'>
                        <Typography
                            variant='h3'
                            className='h3 text-global'
                            dangerouslySetInnerHTML={{ __html: fields?.tab_section?.[2]?.fields?.title as string }}
                        />
                        <Typography
                            className='text-gray para-2'
                            dangerouslySetInnerHTML={{ __html: fields?.tab_section?.[2]?.fields?.description as string }}
                        />
                    </Box>
                </Grid>
            </MotionEducationSection>

            {/* First foundation text */}
            <MotionFirstFoundationTextSection
                ref={foundationTextRef as Ref<HTMLHeadingElement>}
                {...fadeInUp(foundationTextInView)}
                className='founder-first-foundation global-tab tabs-mobile-spacing'
            >
                <Typography
                    variant='h3'
                    className='h2 text-global'
                    dangerouslySetInnerHTML={{ __html: fields?.tab_section?.[3]?.fields?.title as string }}
                />
                <Typography
                    className='para-2 text-gray'
                    dangerouslySetInnerHTML={{ __html: fields?.tab_section?.[3]?.fields?.description as string }}
                />
            </MotionFirstFoundationTextSection>

            {/* First foundation image */}
            <MotionFirstFoundationImageSection
                ref={foundationImageRef as Ref<HTMLHeadingElement>}
                {...fadeInUp(foundationImageInView)}
                className='first-foundation'
            >
                <img
                    src={fields?.tab_section?.[3]?.fields?.banner_image}
                    alt={`${fields?.tab_section?.[3]?.fields?.title} image`}
                />
            </MotionFirstFoundationImageSection>

            {/* Philanthropic section */}
            <MotionPhilanthropicSection
                ref={philanthropicRef as Ref<HTMLHeadingElement>}
                {...fadeInUp(philanthropicInView)}
                className='founder-first-foundation philanthropic-section global-tab tabs-mobile-spacing'
            >
                <Typography
                    variant='h3'
                    className='h2 text-global'
                    dangerouslySetInnerHTML={{ __html: fields?.tab_section?.[4]?.fields?.title as string }}
                />
                <Typography
                    className='para-2 text-gray'
                    dangerouslySetInnerHTML={{ __html: fields?.tab_section?.[4]?.fields?.description as string }}
                />
                <Box className='philanthropic-img'>
                    <img
                        src={fields?.tab_section?.[4]?.fields?.banner_image}
                        alt='philanthropic'
                    />
                </Box>
                <Typography
                    className='para-2 text-gray'
                    dangerouslySetInnerHTML={{ __html: fields?.tab_section?.[4]?.fields?.description_2 as string }}
                />
            </MotionPhilanthropicSection>

            {/* Passing the torch */}
            <MotionPassingTorchSection
                ref={passingTorchRef as Ref<HTMLHeadingElement>}
                {...fadeInUp(passingTorchInView)}
                className='founder-first-foundation philanthropic-section passing-torch-section global-tab tabs-mobile-spacing'
            >
                <Typography
                    variant='h3'
                    className='h2 text-global'
                    dangerouslySetInnerHTML={{ __html: fields?.tab_section?.[5]?.fields?.title as string }}
                />
                <Typography
                    className='para-2 text-gray'
                    dangerouslySetInnerHTML={{ __html: fields?.tab_section?.[5]?.fields?.description as string }}
                />
                <Box className='philanthropic-img'>
                    <img
                        src={fields?.tab_section?.[5]?.fields?.thumbnail}
                        alt='founderbook'
                    />
                </Box>
            </MotionPassingTorchSection>
        </div>
    )
}

export default AboutFounder;
