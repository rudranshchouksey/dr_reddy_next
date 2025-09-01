"use client";

import React, { Fragment, useEffect, useState } from "react";
import { Box, Divider, Skeleton, Stack, Typography } from "@mui/material";
import '@/components/pages/contact-us/style.scss';
import '@/assets/styles/style.scss';
import CardComponent from "@/components/common/ui/Cards";
import CustomPagination from "@/components/common/Button/Pagination";
import { NewsArticle } from "../who-we-are/about-us/page-wrapper";

const LatestNewsCardSection: React.FC = () => {
    const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([]);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchPressReleases = async () => {
            setLoading(true);
            try {
                const apiPath = `api/landing-page-news?page=${currentPage}`;
                const response = await fetch(`/api/server-api-call?apiEndpoint=${encodeURIComponent(apiPath)}`, {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                    cache: "no-store",
                });

                const data = await response.json();
                console.log(data);

                setNewsArticles(data.data || []);
                setTotalPages(data?.meta?.total_pages || 1);
                setTotalCount(data?.meta?.total || 0);
            } catch (error) {
                console.error("Failed to fetch press releases:", error);
            } finally {
                setLoading(false);
                const timeout = setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }, 0);
                return () => clearTimeout(timeout);
            }
        };

        fetchPressReleases();
    }, [currentPage]);

    return (
        <Box className="global-tab">
            <Box className="tabs-mobile-spacing" display="flex" justifyContent="space-between" alignItems="center">
                <Typography className="para-3 text-gray font-weight-700" variant="body1">
                    {`All Releases (${totalCount})`}
                </Typography>
            </Box>

            <Box className="tabs-mobile-spacing">
                <Box className="newsroom-card">
                    {loading ? (
                        <Stack direction="column" spacing={{ xs: "30px", lg: "17px" }}>
                            {Array.from({ length: 10 }).map((_, index) => (
                                <Skeleton key={index} variant="rounded" sx={{ borderRadius: 1.5 }} width="100%" height={170} />
                            ))}
                        </Stack>
                    ) : (
                        newsArticles.map((release, index) => (
                            <Fragment key={index}>
                                <CardComponent
                                    imageSrc={release.field_thumbnail_image ?? "/dummy.png"}
                                    title={release.field_date_and_time}
                                    subTitle={release.title}
                                    btnText="Read More"
                                    link={`/detail-news?1#${release.uuid}`}
                                    variant="v5"
                                />
                                <Divider className="press-card-border" />
                            </Fragment>
                        ))
                    )}

                    {(!loading && totalPages > 1) && (
                        <Box className="pagination-card">
                            <CustomPagination
                                count={totalPages}
                                boundaryCount={2}
                                page={currentPage}
                                onChange={(_, value) => setCurrentPage(value)}
                            />
                        </Box>
                    )}
                </Box>
            </Box>
        </Box>
    );
};

export default LatestNewsCardSection;
