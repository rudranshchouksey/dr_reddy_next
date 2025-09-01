'use client';

import * as React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import { Grid, Typography } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Button from '@/components/common/Button/Button';
import CustomTextField from '@/components/common/ui/TextField';
import CustomAutocomplete, { OptionType } from '@/components/common/ui/CustomAutocomplete';
import { useIsMobile } from '@/lib/hooks/useMobile';
import { CancelIcon } from '@/assets/images/svg/icons';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { useToast } from '@/lib/hooks/useToast';
import parsePhoneNumberFromString from 'libphonenumber-js';
import { commonHeaders, formApiBaseUrl } from '@/lib/config/config';
import { FormIds } from '@/lib/constants/formIds';
import { AxiosError } from 'axios';

type PartnerWithUsFormProps = {
    open: boolean;
    setOpen: (open: boolean) => void;
};

const countryOptions: OptionType[] = [
    { code: '+91', label: 'India' },
    { code: '+1', label: 'United States' },
    { code: '+44', label: 'United Kingdom' },
    { code: '+81', label: 'Japan' },
    { code: '+61', label: 'Australia' },
];

const purposeOptions: OptionType[] = [
    { code: 'collaboration', label: 'Collaboration' },
    { code: 'partnership', label: 'Partnership' },
    { code: 'investment', label: 'Investment' },
];

const formSchema = z.object({
    name: z.string().min(1, 'Fullname is required'),
    email: z.string().email("Invalid email"),
    phone: z
        .string()
        .min(5, "Phone number is too short")
        .refine((val: string) => {
            const phone = parsePhoneNumberFromString(val);
            return phone?.isValid();
        }, { message: "Invalid phone number" }),
    country: z
        .object({
            code: z.string(),
            label: z.string(),
        }, { required_error: 'Country is required' })
        .nullable(),
    purpose: z
        .object({
            code: z.string(),
            label: z.string(),
        }, { required_error: 'Purpose is required' })
        .nullable(),
    message: z.string().min(1, 'Message is required'),
    agree: z.boolean(),
});

type FormValues = z.infer<typeof formSchema>;

export function PartnerWithUsForm({ open, setOpen }: PartnerWithUsFormProps) {

    const {
        control,
        handleSubmit,
        formState: { errors },
        watch,
        reset,
    } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            email: '',
            phone: '',
            country: null,
            purpose: null,
            message: '',
            agree: false,
        },
    });
    const { executeRecaptcha } = useGoogleReCaptcha();
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const { toast, ToastContainer } = useToast();
    const isMobile = useIsMobile();
    const agree = watch('agree');

    const handleClose = () => {
        if (!isSubmitting) {
            setOpen(false);
        }
    };

    const onSubmit = async (formData: FormValues) => {
        try {
            setIsSubmitting(true);
            if (!executeRecaptcha) {
                throw new Error("reCAPTCHA not yet loaded.");
            }

            const recaptchaToken = await executeRecaptcha(FormIds.FORM_ID_PARTNER_WITH_US_POPUP.form_id);

            const recaptchaResponse = await fetch("/api/verify-recaptcha", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token: recaptchaToken }),
            });

            const recaptchaResult = await recaptchaResponse.json();

            if (!recaptchaResult?.success) {
                throw new Error("reCAPTCHA verification failed. Please try again.");
            }

            const requestBody = {
                ...FormIds.FORM_ID_PARTNER_WITH_US_POPUP,
                values: { ...formData, country: formData.country?.label, purpose: formData.purpose?.label },
            };

            const apiResponse = await fetch("/api/server-api-call", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    baseUrl: formApiBaseUrl,
                    apiEndpoint: "/api/form-submit",
                    options: {
                        method: "POST",
                        body: requestBody,
                        headers: { ...commonHeaders },
                    },
                }),
            });

            const apiResult = await apiResponse.json();

            const message = apiResult?.message ?? "Form submitted successfully!";
            toast.success(message);
            reset();
            setOpen(false);

        } catch (error: unknown) {
            console.error("Submission error:", error);
            let message = "Something went wrong. Please try again later.";
            if (error instanceof Error) {
                message = error.message;
            }
            if (error instanceof AxiosError) {
                message = error.message;
            }
            toast.error(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (<>
        <ToastContainer />
        <Dialog
            onClose={handleClose}
            open={open}
            fullWidth
            maxWidth="md"
            slotProps={{
                paper: {
                    sx: {
                        backgroundColor: 'transparent',
                        boxShadow: 'none',
                        overflow: 'hidden',
                        maxWidth: { xs: "100%", lg: '1260px' },
                        maxHeight: { xs: "calc(100dvh-32px)", lg: "1097px" },
                        height: "100%",
                        width: "100%",
                        '@media (max-width: 600px)': {
                            m: 0,
                        },
                    },
                }
            }}
        >
            <DialogContent
                sx={{
                    display: 'flex',
                    flexDirection: "column",
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '100%',
                    height: '100%',
                    '@media (max-width: 600px)': {
                        p: 2,
                    },
                }}
            >
                <Box sx={{ display: 'flex', justifyContent: 'end', alignItems: 'center', width: '100%', height: 'auto', ...(isMobile && { bgcolor: "white", padding: { xs: 2, lg: 4 }, borderRadius: "16px 16px 0px 0px" }) }}>
                    <IconButton
                        aria-label="close"
                        onClick={handleClose}
                        disableRipple
                        disableFocusRipple
                        sx={{ height: { xs: 28, lg: 48 }, width: { xs: 28, lg: 48 } }}
                    >
                        <CancelIcon color={isMobile ? '#000' : '#fff'} />
                    </IconButton>
                </Box>
                <Box component={"form"} onSubmit={handleSubmit(onSubmit)} sx={{ width: '100%', height: '100%', bgcolor: "white", padding: { xs: 2, lg: 4 }, borderRadius: { xs: "0px 0px 16px 16px", lg: 2 }, overflowY: "scroll" }}>
                    <Typography variant='h2' className='h2 font-weight-400 text-global' mb={{ xs: "24px", lg: "18px" }}>{"Partner with us"}</Typography>
                    <Typography variant='body2' className='para-2 font-weight-400 text-gray'>{"To impact global patient health, we collaborate with partners in the healthcare value chain, including pharmaceutical companies, doctors, and hospitals. We prioritize the patient and focus on quality, compliance, and strong relationships."}</Typography>

                    <Grid className="personal-information-detail" container spacing={{ xs: 4, lg: 8 }} maxWidth={"100%"} mt={{ xs: "32px", lg: "40px" }}>
                        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                            <Box className="enquiry-card" sx={{ mb: "0px !important" }}>
                                <Box className="personal-info" sx={{ mb: "0px !important" }}>
                                    <Controller
                                        name="name"
                                        control={control}
                                        render={({ field }) => (
                                            <CustomTextField
                                                value={field.value}
                                                onChange={field.onChange}
                                                placeholder="Name"
                                                label="Full Name"
                                                inputClassName="para-2"
                                                type="underline"
                                                required
                                                error={!!errors.name}
                                                helperText={errors.name?.message}
                                            />
                                        )}
                                    />
                                </Box>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                            <Box className="enquiry-card" sx={{ mb: "0px !important" }}>
                                <Box className="personal-info" sx={{ mb: "0px !important" }}>
                                    <Controller
                                        name="email"
                                        control={control}
                                        render={({ field }) => (
                                            <CustomTextField
                                                inputType='email'
                                                value={field.value}
                                                onChange={field.onChange}
                                                placeholder="Email Address"
                                                label="Email Address"
                                                inputClassName="para-2"
                                                type="underline"
                                                required
                                                error={!!errors.email}
                                                helperText={errors.email?.message}
                                            />
                                        )}
                                    />
                                </Box>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                            <Box className="enquiry-card" sx={{ mb: "0px !important" }}>
                                <Box className="personal-info" sx={{ mb: "0px !important" }}>
                                    <Controller
                                        name="phone"
                                        control={control}
                                        render={({ field }) => (
                                            <CustomTextField
                                                inputType='tel'
                                                value={field.value}
                                                onChange={field.onChange}
                                                placeholder="Phone Number"
                                                label="Phone Number"
                                                inputClassName="para-2"
                                                type="underline"
                                                required
                                                error={!!errors.phone}
                                                helperText={errors.phone?.message}
                                            />
                                        )}
                                    />
                                </Box>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                            <Box className="enquiry-card" sx={{ mb: "0px !important" }}>
                                <Box className="personal-info" sx={{ mb: "0px !important" }}>
                                    <Controller
                                        name="country"
                                        control={control}
                                        render={({ field }) => (
                                            <CustomAutocomplete
                                                {...field}
                                                options={countryOptions}
                                                value={field?.value as OptionType}
                                                onChange={(_, value) => field.onChange(value)}
                                                label="Country"
                                                placeholder="Select Country"
                                                required
                                                renderOptionCustom={(props, option) => (
                                                    <li key={`${option.label}-${option.code}`} {...props}>
                                                        <strong>{option.label}</strong>{" "}
                                                        <span style={{ color: "#888" }}>{option.code}</span>
                                                    </li>
                                                )}
                                                error={!!errors.country}
                                                helperText={errors.country?.message ?? ""}
                                            />
                                        )}
                                    />
                                </Box>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                            <Box className="enquiry-card" sx={{ mb: "0px !important" }}>
                                <Box className="personal-info" sx={{ mb: "0px !important" }}>
                                    <Controller
                                        name="purpose"
                                        control={control}
                                        render={({ field }) => (
                                            <CustomAutocomplete
                                                {...field}
                                                options={purposeOptions}
                                                value={field?.value as OptionType}
                                                onChange={(_, value) => field.onChange(value)}
                                                label="Purpose"
                                                placeholder="Purpose of contacting"
                                                required
                                                renderOptionCustom={(props, option) => (
                                                    <li key={`${option.code}-${option.label}`} {...props}>
                                                        {option.label}
                                                    </li>
                                                )}
                                                error={!!errors.purpose}
                                                helperText={errors.purpose?.message ?? ""}
                                            />
                                        )}
                                    />
                                </Box>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
                            <Box className="enquiry-card enquiry-card-last-child">
                                <Controller
                                    name="message"
                                    control={control}
                                    render={({ field }) => (
                                        <textarea
                                            {...field}
                                            placeholder="Type your message here"
                                            className="para-3"
                                            rows={12}
                                        />
                                    )}
                                />
                                {errors.message && (<p className="text-danger para-3">{errors.message.message}</p>)}
                            </Box>
                        </Grid>
                    </Grid>
                    <Box sx={{ my: { xs: 4, lg: 5 } }}>
                        <Controller
                            name="agree"
                            control={control}
                            render={({ field }) => (
                                <Box display="flex" alignItems={{ xs: "start", lg: "center" }} textAlign={{ xs: "start", lg: "center" }}>
                                    <input
                                        type="checkbox"
                                        id="agree"
                                        name={field.name}
                                        ref={field.ref}
                                        checked={field.value}
                                        onChange={field.onChange}
                                        onBlur={field.onBlur}
                                        className="custom-checkbox"
                                        style={{ marginRight: "8px" }}
                                    />
                                    <label className='para-3 text-gray font-weight-400' htmlFor="agree">
                                        I agree to the{" "}
                                        <a href="https://privacy.drreddys.com/#/notices/3ac215a4-af8c-4393-b01d-e7bcfc9e8c9b" target="_blank" style={{ textDecoration: "none" }}>
                                            Privacy Policy
                                        </a>{" "}
                                        and{" "}
                                        <a href="/terms-of-use" target="_blank" style={{ textDecoration: "none" }}>
                                            Terms of Use
                                        </a>{" "}
                                        of the website
                                    </label>
                                </Box>
                            )}
                        />
                    </Box>
                    <Box>
                        <Button
                            type="submit"
                            variant="primary_button"
                            isDisabled={isSubmitting || !agree}
                        >
                            {`Submit Form`}
                        </Button>
                    </Box>
                </Box>
            </DialogContent>
        </Dialog>
    </>);
}