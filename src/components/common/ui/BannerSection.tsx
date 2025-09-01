'use client';

import { Box, Typography } from '@mui/material'
import React from 'react'
import '@/assets/styles/banner-section.scss';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import CustomTextField from './TextField';
import '@/components/pages/contact-us/Enquiry.scss';
import Button from '../Button/Button';
import { useToast } from '@/lib/hooks/useToast';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { FormIds } from '@/lib/constants/formIds';
import { commonHeaders, formApiBaseUrl } from '@/lib/config/config';
import { AxiosError } from 'axios';

interface BannerComponentProps {
    title: string;
    desc: string;
    buttonText?: string
    link?: string
    isForm?: boolean;
}

const enquirySchema = z.object({
    full_name: z.string().trim().min(1, 'First name is required'),
    email: z.string().trim().email('Invalid email'),
});

type EnquiryForm = z.infer<typeof enquirySchema>;

export default function BannerComponent({ title, desc, buttonText, link, isForm = false }: BannerComponentProps) {

    const { executeRecaptcha } = useGoogleReCaptcha();
    const { toast, ToastContainer } = useToast();
    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
        watch,
        reset
    } = useForm<EnquiryForm>({
        resolver: zodResolver(enquirySchema),
        defaultValues: {
            full_name: '',
            email: '',
        },
    });

    const full_name = watch("full_name").trim();
    const email = watch("email").trim();

    const onSubmit = async (formData: EnquiryForm) => {
        try {
            if (!executeRecaptcha) {
                throw new Error("reCAPTCHA not yet loaded.");
            }

            const recaptchaToken = await executeRecaptcha(FormIds.FORM_ID_FOUNDERS_MEMORIAL_VISIT.form_id);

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
                ...FormIds.FORM_ID_FOUNDERS_MEMORIAL_VISIT,
                values: { ...formData },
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

            const message = apiResult?.message;
            toast.success(message);
            reset();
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
        }
    };

    return (<>
        <ToastContainer />
        <Box className='call-to-action'>
            <Typography variant='h2' className='text-global h2'>{title}</Typography>
            <Typography className='text-gray para-1'>{desc}</Typography>
            {isForm ? (
                <Box component={"form"} onSubmit={handleSubmit(onSubmit)} className='personal-information-detail'>
                    <Box className="enquiry-card" sx={{ my: "40px !important" }}>
                        <Box className='personal-info'>
                            <Controller
                                name="full_name"
                                control={control}
                                render={({ field }) => (
                                    <CustomTextField
                                        value={field.value}
                                        onChange={field.onChange}
                                        placeholder="Full Name"
                                        label="Full Name"
                                        inputClassName="para-2"
                                        type="underline"
                                        required
                                        error={!!errors.full_name}
                                        helperText={errors.full_name?.message}
                                    />
                                )}
                            />
                        </Box>
                        <Box className='personal-info'>
                            <Controller
                                name="email"
                                control={control}
                                render={({ field }) => (
                                    <CustomTextField
                                        inputType='email'
                                        value={field.value}
                                        onChange={field.onChange}
                                        error={!!errors.email}
                                        helperText={errors.email?.message}
                                        placeholder='example@email.com'
                                        inputClassName='para-2'
                                        label="Email"
                                        required
                                        type='underline'
                                    />
                                )}
                            />
                        </Box>
                    </Box>
                    <Button
                        type='submit'
                        isDisabled={(isSubmitting || full_name === "" || email === "")}
                    >
                        {buttonText ?? `Register for a visit`}
                    </Button>
                </Box>
            ) : (
                <Box className='lern-more-btn'>
                    <Button href={link}>{buttonText}</Button>
                </Box>
            )}
        </Box>
    </>);
}

