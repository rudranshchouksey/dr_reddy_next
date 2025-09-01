import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
  Typography,
  Grid,
  Skeleton,
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ShadowCard from '@/components/common/cards/shadowCard';
import Link from 'next/link';
import { TabFields } from './ArticlesAndCaseStudiesTabs';
import { getArticleImgUrl } from '@/lib/config/config';
import CustomPagination from '@/components/common/Button/Pagination';
import { motion } from 'framer-motion';
import { useInViewOnce } from '@/lib/hooks/useInViewOnce';
import { fadeInUp } from '@/lib/constants/animation';

type ArticleProps = {
  coverImage: string,
  title: string,
  uuid: string
  file?: string
}

const MotionBox = motion(Box);

export const getArticleLinkProps = (file?: string, uuid?: string) => {

  const style = { color: 'initial', textDecoration: 'none' };

  if (file) {
    return { href: file, target: "_blank", style };
  }
  return { href: `/articles?4#${uuid}`, style };
};

const ArticlesAndBlogsTab: React.FC<TabFields> = ({ tab_slug }) => {
  // const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(null);
  const [sortAnchorEl, setSortAnchorEl] = useState<null | HTMLElement>(null);
  const [page, setPage] = useState(1);
  const [articles, setArticles] = useState<ArticleProps[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [sortOrder, setSortOrder] = useState<string>('desc');
  const [loading, setLoading] = useState<boolean>(true);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const { ref: mainRef, inView: mainInView } = useInViewOnce(0.1);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);

        const apiUrl = `/api/businessproductarticles?category=${tab_slug}&page=${page}&sort=${sortOrder}`;
        const response = await fetch(`/api/server-api-call?apiEndpoint=${encodeURIComponent(apiUrl)}`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
          cache: 'no-store',
        });

        if (!response.ok) throw new Error('Failed to fetch articles');

        const data = await response.json();
        console.log('article' + data)
        setArticles(data.data || []);
        setTotalPages(data.total_pages || 1);
      } catch (error) {
        console.error('Error fetching articles:', error);
      } finally {
        setLoading(false);
      }
    };

    if (tab_slug) {
      fetchArticles();
    }
  }, [tab_slug, page, sortOrder]);

  // const handleFilterClick = (event: React.MouseEvent<HTMLElement>) => {
  //   setFilterAnchorEl(event.currentTarget);
  // };

  const handleSortClick = (event: React.MouseEvent<HTMLElement>) => {
    setSortAnchorEl(event.currentTarget);
  };

  // const handleFilterClose = () => {
  //   setFilterAnchorEl(null);
  // };

  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSortSelect = (order: string) => {
    setSortOrder(order);
    setSortAnchorEl(null);
    setPage(1);
  };

  const sortOptions = [
    { label: 'Newest First', value: 'desc' },
    { label: 'Oldest First', value: 'asc' },
  ];

  return (
    <MotionBox ref={mainRef} {...fadeInUp(mainInView)}>
      <Box
        className="tabs-mobile-spacing"
        display="flex"
        flexDirection={isSmallScreen ? "column" : "row"}
        gap={isSmallScreen ? "16px" : "0"}
        justifyContent="space-between"
        alignItems="center"
        sx={{ marginBottom: isSmallScreen ? 4 : 8 }}
      >
        <Typography className="para-3 text-gray font-weight-700" variant="body1">
          {`All Articles & Blogs (${articles.length})`}
        </Typography>

        <Box display="flex" gap={2}>
          {/* <Button
            id="filter-menu-button"
            aria-controls={filterAnchorEl ? 'filter-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={filterAnchorEl ? 'true' : undefined}
            variant="contained"
            disableElevation
            disableRipple
            onClick={handleFilterClick}
            endIcon={<KeyboardArrowDownIcon />}
            className="filter-menu-button para-3 text-primary"
            sx={{
              borderRadius: '999px', background: "#F6F3FC",
              boxShadow: "none",
              backgroundColor: "#F6F3FC",
              padding: "8px 20px !important",
              ":hover": {
                boxShadow: "none"
              }
            }}
          >
            All fields
          </Button>
          <Menu
            id="filter-menu"
            anchorEl={filterAnchorEl}
            open={Boolean(filterAnchorEl)}
            onClose={handleFilterClose}
            MenuListProps={{ 'aria-labelledby': 'filter-menu-button' }}
          >
            {['All Filter', 'Infectious Diseases', 'Oncology'].map((menu, index) => (
              <MenuItem key={index} onClick={handleFilterClose} disableRipple sx={{ width: "170px", padding: "12px !important" }}>
                {menu}
              </MenuItem>
            ))}
          </Menu> */}

          <Button
            id="sort-menu-button"
            aria-controls={sortAnchorEl ? 'sort-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={sortAnchorEl ? 'true' : undefined}
            variant="contained"
            disableElevation
            disableRipple
            onClick={handleSortClick}
            endIcon={<KeyboardArrowDownIcon />}
            className="filter-menu-button para-3 text-primary"
            sx={{
              borderRadius: '999px', background: "#F6F3FC",
              boxShadow: "none",
              backgroundColor: "#F6F3FC",
              padding: "8px 20px !important",
              ":hover": {
                boxShadow: "none"
              }
            }}
          >
            {sortOptions.find(option => option.value === sortOrder)?.label || ''}
          </Button>
          <Menu
            id="sort-menu"
            anchorEl={sortAnchorEl}
            open={Boolean(sortAnchorEl)}
            onClose={() => setSortAnchorEl(null)}
            MenuListProps={{ 'aria-labelledby': 'sort-menu-button' }}
          >
            {sortOptions.map((menu, index) => (
              <MenuItem key={index} disableRipple onClick={() => handleSortSelect(menu.value)} sx={{ width: "150px", padding: "12px !important" }}>
                {menu.label}
              </MenuItem>
            ))}
          </Menu>
        </Box>
      </Box>

      <Grid columns={{ xs: 4, sm: 8, md: 12 }} container spacing={"32px"} mt={2} margin="auto" px={{ xs: 2, lg: 0 }}>
        {loading
          ? Array.from({ length: 6 }).map((_, index) => (
            <Grid key={index} size={4}>
              <Skeleton
                variant="rounded"
                sx={{ borderRadius: 2, width: "100%", height: { xs: 200, lg: 400 } }}
              />
            </Grid>
          ))
          : articles.map((article, index) => (
            <Grid size={4} key={index}>
              <Link {...getArticleLinkProps(article?.file, article?.uuid)}>
                <div className="test-content-hub-section">
                  <ShadowCard
                    imageSrc={getArticleImgUrl(article.coverImage)}
                    title={article.title}
                  />
                </div>
              </Link>
            </Grid>
          ))}
      </Grid>

      <Box className="pagination-card" mb={isSmallScreen ? "72px" : "124px"}>
        {(!loading && totalPages > 1) && (
          <CustomPagination
            count={totalPages}
            boundaryCount={2}
            page={page}
            onChange={handlePageChange}
            sx={{
              '& ul': {
                justifyContent: "flex-end"
              }
            }}
          />
        )}
      </Box>

    </MotionBox>
  );
};

export default ArticlesAndBlogsTab;
