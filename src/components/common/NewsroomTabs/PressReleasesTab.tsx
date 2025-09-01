import React, { Fragment, useEffect, useState } from 'react'
import { Box, Divider, Skeleton, Stack, Typography } from '@mui/material';
import CardComponent from '../ui/Cards';
import FilterDropdown from '../Dropdown/FilterDropdown';
import CustomPagination from '../Button/Pagination';
import { NewsTab } from '../NewsroomSectionTabs';

export type PressReleasesTypes = {
  title: string;
  image: string;
  link: string;
  date: string
};

const PressReleasesTab = ({ fields }: NewsTab) => {

  const [pressReleases, setPressReleases] = useState<PressReleasesTypes[]>([]);
  const [availableYears, setAvailableYears] = useState<string[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [year, setYear] = useState('');
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const yearOptions = [
    { label: "All Years", value: "" },
    ...availableYears.map(y => ({ label: y, value: y })),
  ];

  useEffect(() => {
    const fetchPressReleases = async () => {
      setIsLoading(true);
      try {
        const apiUrl = `api/content-listing?type=${fields.tab}&page=${page}&year=${year}`;
        const res = await fetch(`/api/server-api-call?apiEndpoint=${encodeURIComponent(apiUrl)}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
        });
        const json = await res.json();
        console.log(json);

        setPressReleases(json.data || []);
        setAvailableYears(json.available_years || []);
        setTotalPages(json.total_pages || 1);
        setTotalCount(json.total_count || 0);
      } catch (error) {
        console.error("Error fetching press releases:", error);
      } finally {
        setIsLoading(false);
        const timeout = setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, 0);
        return () => clearTimeout(timeout);
      }
    };

    fetchPressReleases();
  }, [year, page, fields.tab]);


  const handleYearChange = (val: string) => {
    setYear(val);
    setPage(1);
  };

  return (<>
    <Box className="tabs-mobile-spacing" display={"flex"} justifyContent={"space-between"} alignItems={"center"}>
      <Typography className='para-3 text-gray font-weight-700' variant='body1'>{`All Releases (${totalCount})`}</Typography>
      <FilterDropdown
        menuOptions={yearOptions}
        onSelect={handleYearChange}
        defaultValue="all"
      />

    </Box>
    <Box className="tabs-mobile-spacing">
      <Box className='newsroom-card'>
        {isLoading ? (
          <Stack direction="column" spacing={{ xs: "30px", lg: "17px" }}>
            {Array.from({ length: 10 }).map((_, index) => (
              <Fragment key={index}>
                <Skeleton variant="rounded" sx={{ borderRadius: 1.5 }} width={"100%"} height={170} />
              </Fragment>
            ))}
          </Stack>
        ) : (
          pressReleases.map((item, index) => (
            <Fragment key={index}>
              <CardComponent
                title={item.date}
                subTitle={item.title}
                btnText="Read More"
                link={item.link}
                variant='v6'
              />
              <Divider className="press-card-border" />
            </Fragment>
          ))
        )}

        {(!isLoading && totalPages > 1) && (
          <Box className="pagination-card">
            <CustomPagination
              count={totalPages}
              boundaryCount={2}
              page={page}
              onChange={(event, value) => setPage(value)}
            />
          </Box>
        )}
      </Box>

    </Box>
  </>);
}

export default PressReleasesTab;