/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @next/next/no-img-element */
import React, { Ref, useEffect, useRef, useState } from 'react'
import { Box, Drawer, Grid, Skeleton, Typography } from '@mui/material'
import { useIsMobile } from '@/lib/hooks/useMobile'
import Button from '@/components/common/Button/Button'
import { LeadershipTabInfo } from './page-wrapper'
import { VideoModelDialog } from '@/components/common/Dialog/Dialog';
import { CancelIcon } from '@/assets/images/svg/icons';
import './Management.scss'
import { motion } from 'framer-motion'
import { useInViewOnce } from '@/lib/hooks/useInViewOnce'
import { fadeInUp } from '@/lib/constants/animation'

export type LeadershipProfile = {
    title: string;
    category: string;
    designation: string;
    image: string;
    bio: string;
    video: string;
};

const MotionManagementBox = motion(Box);
const ITEMS_PER_PAGE = 12;

const Management = ({ fields }: LeadershipTabInfo) => {

    const [leadershipProfiles, setLeadershipProfiles] = useState<LeadershipProfile[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isVideoDialogOpen, setIsVideoDialogOpen] = useState(false);
    const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);
    const [activeProfileIndex, setActiveProfileIndex] = useState<number | null>(null);
    const isMobileScreen = useIsMobile(575);

    useEffect(() => {
        const fetchAllProfiles = async () => {
            setIsLoading(true);
            try {
                let allProfiles: LeadershipProfile[] = [];
                let page = 1;

                while (true) {
                    const apiUrl = `/api/board-of-directors?tab=${fields.tab}&page=${page}`;
                    const res = await fetch(
                        `/api/server-api-call?apiEndpoint=${encodeURIComponent(apiUrl)}`,
                        {
                            method: "GET",
                            headers: { "Content-Type": "application/json" },
                            cache: "no-store",
                        }
                    );

                    if (!res.ok) {
                        console.error(`Error fetching page ${page}:`, res.statusText);
                        break;
                    }

                    const json = await res.json();
                    const pageData: LeadershipProfile[] = json.data || [];
                    const perPage = json.per_page || ITEMS_PER_PAGE;

                    allProfiles = [...allProfiles, ...pageData];

                    // If this page returned less than per_page items, no more data
                    if (pageData.length < perPage) {
                        break;
                    }

                    page++;
                }

                setLeadershipProfiles(allProfiles);
            } catch (error) {
                console.error("Error fetching leadership profiles:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchAllProfiles();
    }, [fields?.tab]);

    const handleClosePopoverAndDrawer = () => {
        setActiveProfileIndex(null);
        setIsDrawerOpen(false);
        setPopupData(null);
    };

    const handleOpenVideoDialog = (video: string) => {
        setActiveProfileIndex(null);
        setActiveVideoUrl(video);
        setIsVideoDialogOpen(true);
        setIsDrawerOpen(false);
    };

    const selectedProfile = activeProfileIndex !== null ? leadershipProfiles[activeProfileIndex] : null;

    const gridRef = useRef<HTMLDivElement>(null);
    const [popupData, setPopupData] = useState<{
        index: number;
        top: number;
        left: number;
        opacity: number | string;
        height: number | string;
        popupWidth: number | string;
    } | null>(null);

    const handleClick = (index: number, e: React.MouseEvent<HTMLDivElement>) => {
        const newIndex = index === activeProfileIndex ? null : index;
        setActiveProfileIndex(newIndex as number);

        // Scroll the card to 95px from top (only on desktop)
        if (!isMobileScreen && newIndex !== null) {
            const cardEl = e.currentTarget;
            const cardTop = cardEl.getBoundingClientRect().top + window.scrollY;
            const scrollTo = cardTop - 95; // offset of 50px from top

            window.scrollTo({
                top: scrollTo,
                behavior: 'smooth',
            });
        }

        if (!isMobileScreen) {
            const grid = gridRef.current;
            if (!grid) return;

            const columnCount = 4;
            const gap = 24;

            const gridRect = grid.getBoundingClientRect();
            const columnWidth = (gridRect.width - gap * (columnCount - 1)) / columnCount;

            const cardEl = e.currentTarget;

            const columnIndex = index % columnCount;
            const correctedColumn = Math.min(columnIndex, columnCount - 2);
            const leftOffset = correctedColumn * (columnWidth + gap);

            setPopupData((prev) => ({
                popupWidth: `${(2 * columnWidth) + gap}px`,
                index,
                left: leftOffset + 36,
                top: cardEl.offsetTop + cardEl.offsetHeight + 10,
                opacity: (prev?.index === index && prev?.opacity !== 0) ? 0 : 1,
                height: (prev?.index === index && prev?.height !== "0px") ? "0px" : "auto",
            }));
        } else {
            setIsDrawerOpen(newIndex !== null);
        }
    };

    useEffect(() => {
        const handleResize = () => {
            if (popupData && activeProfileIndex !== null && gridRef.current) {
                const card = gridRef.current.querySelectorAll('.management-member')[activeProfileIndex] as HTMLElement;
                if (card) {
                    handleClick(activeProfileIndex, { currentTarget: card } as React.MouseEvent<HTMLDivElement>);
                }
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [popupData, activeProfileIndex]);

    const { ref: boxRef, inView: boxInView } = useInViewOnce(0.1);

    return (
        <MotionManagementBox ref={boxRef as Ref<HTMLHeadingElement>} {...fadeInUp(boxInView)}>
            <Grid ref={gridRef} container spacing={3}>
                {isLoading ? (
                    Array.from({ length: 10 }).map((_, index) => (
                        <Grid key={index} size={{ lg: 3, md: 4, xs: 12 }}>
                            <Skeleton
                                variant="rounded"
                                sx={{ borderRadius: 1.5 }}
                                width={"100%"}
                                height={316}
                            />
                        </Grid>
                    ))
                ) : (
                    leadershipProfiles.map((item, index) => (
                        <Grid key={index} size={{ lg: 3, md: 4, xs: 12 }}>
                            <Box
                                className={`management-member ${activeProfileIndex === index ? "member-active-card" : ""} ${activeProfileIndex === null ? "member-active-card" : ""}`}
                                onClick={(e) => handleClick(index, e)}
                                sx={{ cursor: "pointer" }}
                            >
                                <img src={item.image} alt={`${item.title}-image`} />
                                <Box className='member-information pointer-none'>
                                    <Typography variant='h3' className='para-1 text-white font-weight-400' mb={"2px"}>{item.title}</Typography>
                                    <Typography className='para-4 text-neutral-400 font-weight-400'>{item.designation}</Typography>
                                </Box>
                            </Box>
                        </Grid>
                    ))
                )}
            </Grid>

            {(popupData && selectedProfile) && (
                <div
                    className="popup"
                    style={{
                        top: popupData.top,
                        left: popupData.left,
                        opacity: popupData.opacity,
                        height: popupData.height,
                        width: popupData.popupWidth, // spans 2 columns + 1 gap
                        transition: 'all 0.3s ease',
                        position: "absolute",
                    }}
                >
                    <Box>
                        <Box display="flex" justifyContent="space-between" alignItems="center" position={"relative"}>
                            <Typography className='para-1 font-weight-400 text-secondary'>{selectedProfile.title}</Typography>
                            <CancelIcon style={{ cursor: 'pointer', position: "absolute", top: "-12px", right: "-12px" }} onClick={handleClosePopoverAndDrawer} />
                        </Box>

                        <Typography
                            className='para-2 font-weight-400'
                            sx={{ color: "#000" }}
                            my={2}
                            dangerouslySetInnerHTML={{ __html: selectedProfile.bio }}
                        />
                        {selectedProfile?.video && (
                            <Button variant="link_cta" onClick={() => handleOpenVideoDialog(selectedProfile.video)}>{"Watch Leader’s POV Video"}</Button>
                        )}
                    </Box>
                </div>
            )}

            <Drawer
                anchor='bottom'
                open={isDrawerOpen}
                onClose={handleClosePopoverAndDrawer}
                className='member-profile-wrap'
                slotProps={{
                    paper: {
                        sx: {
                            top: "16px",
                        },
                    },
                }}
            >
                {selectedProfile && (
                    <Box>
                        <Box className='member-close-icon' onClick={handleClosePopoverAndDrawer} sx={{
                            borderRadius: "50%",
                            height: "32px",
                            width: "32px",
                            padding: "5px",
                            background: "#94949480;"
                        }}>
                            <CancelIcon width={22} height={22} color='#FFFFFF' />
                        </Box>
                        <Box className='member-profile'>
                            <img src={selectedProfile.image} alt={`${selectedProfile.title}-image`} />
                        </Box>
                        <Box className='member-personal-detail'>
                            <Typography variant='h3' className='para-1 text-secondary font-weight-700'>{selectedProfile.title}</Typography>
                            <Typography component='span' className='text-global para-4 font-weight-400'>{selectedProfile.designation}</Typography>
                            <Typography variant='h6' className='para-3 text-global font-weight-700' dangerouslySetInnerHTML={{ __html: selectedProfile.bio }} />
                        </Box>
                        <Box className='member-video tabs-mobile-spacing' pb={"24px !important"}>
                            {selectedProfile?.video && (
                                <Button variant="link_cta" onClick={() => handleOpenVideoDialog(selectedProfile.video)}>{"Watch Leader’s POV Video"}</Button>
                            )}
                        </Box>
                    </Box>
                )}
            </Drawer>

            <VideoModelDialog open={isVideoDialogOpen} setOpen={setIsVideoDialogOpen}>
                <iframe
                    className='background-video-iframe'
                    src={activeVideoUrl as string}
                    allowFullScreen={true}
                    allow="encrypted-media"
                />
            </VideoModelDialog>
        </MotionManagementBox>
    );
}

export default Management
