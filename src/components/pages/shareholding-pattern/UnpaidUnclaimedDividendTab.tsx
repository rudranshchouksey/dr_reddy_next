"use client";

import React, { useState } from 'react'
import { Box, Divider, Grid, Skeleton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import CustomTextField from '@/components/common/ui/TextField';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Button from '@/components/common/Button/Button';
import "@/components/pages/contact-us/Enquiry.scss";
import { useIsMobile } from '@/lib/hooks/useMobile';

type UnpaidDividend = {
    folio_number: string;
    investor_name: string;
    last_name: string;
    address: string;
    year: string;
    amount: number;
    due_date: number;
    status: 'Unpaid' | 'Paid';
};

// Improved schema with proper validation and naming
const unpaidDividendSchema = z.object({
    folio_number: z.string()
        .min(5, 'Folio number is required and must be at least 5 characters')
        .max(20, 'Folio number must be at most 20 characters')
        .regex(/^[A-Za-z0-9]+$/, 'Folio number must be alphanumeric'),
    last_name: z.string()
        .min(2, 'Last name is required and must be at least 2 characters')
        .max(50, 'Last name must be at most 50 characters'),
    pincode: z.string()
        .min(6, 'Pincode is required and must be 6 digits')
        .max(6, 'Pincode must be 6 digits')
        .regex(/^\d{6}$/, 'Pincode must be exactly 6 digits'),
});

type UnpaidDividendForm = z.infer<typeof unpaidDividendSchema>;

const UnpaidUnclaimedDividendTab = () => {

    const [apiData, setApiData] = useState<UnpaidDividend[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const isMobile = useIsMobile();

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<UnpaidDividendForm>({
        resolver: zodResolver(unpaidDividendSchema),
        defaultValues: {
            folio_number: '',
            last_name: '',
            pincode: '',
        },
    });

    const handleFormSubmit = async ({ folio_number, last_name, pincode }: UnpaidDividendForm) => {
        setLoading(true);
        try {
            // Replace with your actual API endpoint
            const apiUrl = `api/dividend/search?folio_number=${folio_number}&last_name=${last_name}&pincode=${pincode}`;
            const res = await fetch(`/api/server-api-call?apiEndpoint=${encodeURIComponent(apiUrl)}`, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
                cache: "no-store",
            });

            if (!res.ok) throw new Error('Failed to fetch data');
            const result = await res.json();
            setApiData(result?.data);
        } catch (error: unknown) {
            if (error instanceof Error) {
                console.log(error.message);
            } else {
                console.log('Something went wrong');
            }
        } finally {
            setLoading(false);
        }
    };

    return (<>
        <Box mt={{ xs: 9, lg: 8 }}>
            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                    <Box className='tabs-mobile-spacing'>
                        <Box className='enquiry-title'>
                            <Typography variant='h2' className='h2 text-global'>Unpaid & Unclaimed Dividend</Typography>
                        </Box>
                        <Box component={"form"} onSubmit={handleSubmit(handleFormSubmit)} className='personal-information-detail'>
                            <Box className='enquiry-card'>
                                <Box className='personal-info' pb={{ xs: 2, lg: 5 }}>
                                    <Controller
                                        name="last_name"
                                        control={control}
                                        render={({ field }) => (
                                            <CustomTextField
                                                value={field.value}
                                                onChange={field.onChange}
                                                placeholder="Name"
                                                label="Investor’s Last Name"
                                                inputClassName="para-2"
                                                type="underline"
                                                required
                                                error={!!errors.last_name}
                                                helperText={errors.last_name?.message}
                                            />
                                        )}
                                    />
                                </Box>
                                <Box className='personal-info' pb={{ xs: 2, lg: 5 }}>
                                    <Controller
                                        name="pincode"
                                        control={control}
                                        render={({ field }) => (
                                            <CustomTextField
                                                value={field.value}
                                                onChange={field.onChange}
                                                error={!!errors.pincode}
                                                helperText={errors.pincode?.message}
                                                placeholder='John Bastian'
                                                inputClassName='para-2'
                                                label="Address Pincode"
                                                required
                                                type='underline'
                                            />
                                        )}
                                    />
                                </Box>
                                <Box className='personal-info' pb={5} style={{ marginBottom: 0 }}>
                                    <Controller
                                        name="folio_number"
                                        control={control}
                                        render={({ field }) => (
                                            <CustomTextField
                                                value={field.value}
                                                onChange={field.onChange}
                                                error={!!errors.folio_number}
                                                helperText={errors.folio_number?.message}
                                                placeholder='John Bastian'
                                                inputClassName='para-2'
                                                label="Folio Number"
                                                required
                                                type='underline'
                                            />
                                        )}
                                    />
                                </Box>
                                <Button
                                    type='submit'
                                    variant='primary_button'
                                    isDisabled={isSubmitting}
                                >
                                    {`Submit`}
                                </Button>
                            </Box>
                        </Box>
                    </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                    {loading ? (
                        <Skeleton variant="rectangular" width="100%" height="100%" sx={{ bgcolor: '#f0f0f0' }} />
                    ) : (apiData?.length > 0 ?
                        <Box sx={{ borderRadius: "8px", border: "1px solid #EAEAEA", background: "#F5F5F5", padding: "24px", display: "flex", flexDirection: "column" }}>
                            <Box>
                                <Typography variant="h6" fontWeight="bold" mb={{ xs: 2, lg: 2.5 }}>
                                    Investor details
                                </Typography>

                                <Grid container spacing={isMobile ? 1 : 2}>
                                    <Grid size={{ sm: 6 }}>
                                        <Typography color="text.secondary">Folio No./DP Id-Client ID</Typography>
                                    </Grid>
                                    <Grid size={{ sm: 6 }}>
                                        <Typography>{apiData[0]?.folio_number}</Typography>
                                    </Grid>

                                    <Grid size={{ sm: 6 }}>
                                        <Typography color="text.secondary">Investor Name</Typography>
                                    </Grid>
                                    <Grid size={{ sm: 6 }}>
                                        <Typography>{apiData[0]?.last_name}</Typography>
                                    </Grid>

                                    <Grid size={{ sm: 6 }}>
                                        <Typography color="text.secondary">Address</Typography>
                                    </Grid>
                                    <Grid size={{ sm: 6 }}>
                                        <Typography>{apiData[0]?.address}</Typography>
                                    </Grid>
                                </Grid>
                            </Box>
                            <Divider sx={{ my: 4 }} />
                            <Box>
                                <Typography variant="h6" fontWeight="bold" mb={{ xs: 2, lg: 2.5 }}>
                                    Details of unpaid/ unclaimed dividend amount
                                </Typography>

                                <TableContainer>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>Year</TableCell>
                                                <TableCell align="left">Amount</TableCell>
                                                <TableCell align="left">Due date of transfer to IEPF</TableCell>
                                                <TableCell align="left">Status</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {apiData.map((entry, index) => (
                                                <TableRow key={index}>
                                                    <TableCell>{entry.year}</TableCell>
                                                    <TableCell align="left">{entry.amount}</TableCell>
                                                    <TableCell align="left">{entry.due_date}</TableCell>
                                                    <TableCell align="left">{entry.status}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </Box>
                        </Box> 
                        : 
                        null
                    )}
                </Grid>
            </Grid>
        </Box>
    </>);
}

export default UnpaidUnclaimedDividendTab;