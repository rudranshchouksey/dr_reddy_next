/* eslint-disable @next/next/no-img-element */

'use client'
import React, { useState } from 'react';
import styles from './VideoCard.module.scss';
import ReddyTypography from '../../ReddyTypography';
import { VideoModelDialog } from '../../Dialog/Dialog';

interface VideoCardProps {
    title: string;
    description: string;
    videoSrc: string;
    thumbnail: string;
    imageSrc?: string
}

const VideoCard: React.FC<VideoCardProps> = ({ title, thumbnail, description, videoSrc }) => {
    const [open, setOpen] = useState(false);

    return (<>
        <div className={styles.videoCard} onClick={() => setOpen(true)}>
            <div className={styles.videoCardImageBox}>
                <img
                    src={thumbnail || '/card-image.png'}
                    alt={title}
                    className={styles.cardThumbnail}
                />
            </div>
            <div className={styles.videoCardText}>
                <ReddyTypography variant='Tg'>{title}</ReddyTypography>
                <ReddyTypography variant='B1' fontWeight={700}>{description}</ReddyTypography>
            </div>
        </div>
        <VideoModelDialog open={open} setOpen={setOpen}>
            <iframe
                className='background-video-iframe'
                src={videoSrc}
                allowFullScreen={true}
                allow="encrypted-media"
            />
        </VideoModelDialog>
    </>);
};

export default VideoCard;

























