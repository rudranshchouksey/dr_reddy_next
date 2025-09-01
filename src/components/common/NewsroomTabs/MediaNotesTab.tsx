import React, { Fragment, useEffect, useState } from 'react'
import { Box, Divider, Skeleton, Stack, Typography } from '@mui/material';
import CardComponent from '../ui/Cards';
import { NewsTab } from '../NewsroomSectionTabs';
import FilterDropdown from '../Dropdown/FilterDropdown';
import { PressReleasesTypes } from './PressReleasesTab';
import CustomPagination from '../Button/Pagination';

const MediaNotesTab = ({ fields }: NewsTab) => {

  const [mediaNotesList, setMediaNotesList] = useState<PressReleasesTypes[]>([]);
  const [filterYears, setFilterYears] = useState<string[]>([]);
  const [paginationTotalPages, setPaginationTotalPages] = useState(1);
  const [contentTotalCount, setContentTotalCount] = useState(0);
  const [selectedYear, setSelectedYear] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isContentLoading, setIsContentLoading] = useState(false);

  const yearDropdownOptions = [
    { label: "All Years", value: "" },
    ...filterYears.map(year => ({ label: year, value: year })),
  ];

  useEffect(() => {
    const fetchMediaNotes = async () => {
      setIsContentLoading(true);
      try {
        const apiUrl = `api/content-listing?type=${fields.tab}&page=${currentPage}&year=${selectedYear}`;
        const res = await fetch(`/api/server-api-call?apiEndpoint=${encodeURIComponent(apiUrl)}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
        });
        const json = await res.json();
        console.log(json);

        setMediaNotesList(json.data || []);
        setFilterYears(json.available_years || []);
        setPaginationTotalPages(json.total_pages || 1);
        setContentTotalCount(json.total_count || 0);
      } catch (error) {
        console.error("Error fetching media notes:", error);
      } finally {
        setIsContentLoading(false);
        const timeout = setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, 0);
        return () => clearTimeout(timeout);
      }
    };

    fetchMediaNotes();
  }, [selectedYear, currentPage, fields.tab]);

  const handleYearFilterChange = (year: string) => {
    setSelectedYear(year);
    setCurrentPage(1);
  };

  return (<>
    <Box className="tabs-mobile-spacing" display={"flex"} justifyContent={"space-between"} alignItems={"center"}>
      <Typography className='para-3 text-gray font-weight-700' variant='body1'>{`All Media Notes (${contentTotalCount})`}</Typography>
      <FilterDropdown
        menuOptions={yearDropdownOptions}
        onSelect={handleYearFilterChange}
        defaultValue="all"
      />
    </Box>

    <Box className="tabs-mobile-spacing">
      <Box className='newsroom-card'>
        {isContentLoading ? (
          <Stack direction="column" spacing={{ xs: "30px", lg: "17px" }}>
            {Array.from({ length: 10 }).map((_, index) => (
              <Fragment key={index}>
                <Skeleton variant="rounded" sx={{ borderRadius: 1.5 }} width={"100%"} height={170} />
              </Fragment>
            ))}
          </Stack>
        ) : (
          mediaNotesList.map((item, index) => (
            <Fragment key={index}>
              <CardComponent
                title={item.date}
                subTitle={item.title}
                btnText="Read More"
                link={item.link}
                variant='v6'
              />
              <Divider className='press-card-border' />
            </Fragment>
          )))}

        {(!isContentLoading && paginationTotalPages > 1) && (
          <Box className="pagination-card">
            <CustomPagination
              count={paginationTotalPages}
              boundaryCount={2}
              page={currentPage}
              onChange={(event, value) => setCurrentPage(value)}
            />
          </Box>
        )}
      </Box>

    </Box>
  </>)
}

export default MediaNotesTab;