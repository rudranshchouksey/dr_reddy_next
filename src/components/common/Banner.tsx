import React from 'react'
import { Box, Button, Typography } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Image, { StaticImageData } from 'next/image'
import { useRouter } from 'next/navigation'
import '@/assets/styles/banner-component.scss'

interface BannerComponentProps {
    imageSrc: string | StaticImageData;
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
}

const BannerComponent: React.FC<BannerComponentProps> = ({ imageSrc, title, description, buttonText, buttonLink }) => {
    const router = useRouter();

    return (
        <Box className='for-investor-card my-200'>
            <Box className='investor-card-wrap'>
                <Image src={imageSrc} alt="banner-image" width={56} height={56} />
                <Box>
                    <Typography variant='h4' className='h4 text-secondary'>{title}</Typography>
                    <Typography className='para-2 text-gray'>{description}</Typography>
                </Box>
            </Box>
            <Box className='custom-btn'>
                <Button onClick={() => router.push(buttonLink)}>
                    {buttonText} <ArrowForwardIcon />
                </Button>
            </Box>
        </Box>
    )
}

export default BannerComponent
