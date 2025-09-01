"use client";

import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { TabItem } from './Tabs';

const ShareTransferInformation = ({ data }: { data: TabItem }) => {
    return (<>
        <Box className="tabs-mobile-spacing" mt={{ xs: 9, lg: 8 }} mb={{ xs: 9, lg: 25 }}>
            <Box mb={{ xs: 5, lg: 7 }}>
                <Typography variant='h2' className='h2 text-global'>Share Transfer Information</Typography>
            </Box>
            <Grid container rowSpacing={2} columnSpacing={{ xs: 0, lg: 8 }}>
                {data?.fields?.share_transfer_information_list?.map((agent, index) => (
                    <Grid key={index} size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                        <Box sx={{ borderRadius: "8px", background: "#F7F7F7", padding: { xs: 2, lg: 3 }, display: "flex", flexDirection: "column" }}>
                            <Typography className="para-1 font-weight-700 text-global" variant="h6" mb={{ xs: 3.5, lg: 4 }}>
                                {agent.fields.title}
                            </Typography>

                            <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: "14px", lg: "16px" } }}>
                                <Typography className="para-2 font-weight-400 text-global" variant="body1">
                                    {agent.fields.name}
                                </Typography>
                                <Typography className="para-2 font-weight-400 text-global" variant="body1">
                                    {agent.fields.address}
                                </Typography>
                                <Typography className="para-2 font-weight-400 text-global" variant="body1">
                                    Ph: {agent.fields.phone}
                                </Typography>
                                <Typography className="para-2 font-weight-400 text-global" variant="body1">
                                    Fax: {agent.fields.fax}
                                </Typography>
                                <Typography className="para-2 font-weight-400 text-global" variant="body1">
                                    Email: {agent.fields.email}
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </Box>
    </>);
}

export default ShareTransferInformation;