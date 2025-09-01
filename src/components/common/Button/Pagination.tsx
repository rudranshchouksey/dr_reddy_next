"use client";

import React from 'react';
import {
    Box,
    Pagination as MuiPagination,
    PaginationProps as MuiPaginationProps,
    Stack
} from '@mui/material';
import "@/assets/styles/button-style.scss";

type CustomPaginationProps = {
    count: number;
    page?: number;
    onChange?: MuiPaginationProps['onChange'];
    boundaryCount?: number;
} & Omit<MuiPaginationProps, 'count' | 'page' | 'onChange' | 'boundaryCount'>;

const CustomPagination: React.FC<CustomPaginationProps> = ({ count, page, onChange, boundaryCount = 1, siblingCount = 0, ...rest }) => {
    return (
        <Box className='custom-pagination'>
            <Stack spacing={2}>
                <MuiPagination
                    count={count}
                    page={page}
                    onChange={onChange}
                    boundaryCount={boundaryCount}
                    variant="text"
                    siblingCount={siblingCount}
                    {...rest}
                />
            </Stack>
        </Box>
    );
};

export default CustomPagination;
