'use client';

import React from 'react'
import { Box, Typography } from '@mui/material'
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import '@/assets/styles/banner-section.scss';
import '@/components/pages/contact-us/Enquiry.scss';

import CustomButton from "@/components/common/Button/Button";
import CustomTextField from './common/ui/TextField';

const enquirySchema = z.object({
    fullName: z.string().min(1, 'First name is required'),
    email: z.string().email('Invalid email'),
});

type EnquiryForm = z.infer<typeof enquirySchema>;

function SampleFooterForm1() {

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
        watch
    } = useForm<EnquiryForm>({
        resolver: zodResolver(enquirySchema),
        defaultValues: {
            fullName: '',
            email: '',
        },
    });

    const fullName = watch("fullName");
    const email = watch("email");

    const handleFormSubmit = async (formData: EnquiryForm) => {
        const payload = {
          form_id: "founders_memorial_visit",
          values: {
            fullName: formData.fullName,
            email: formData.email,
          },
        };
      
        try {
          console.log(payload)
          const response = await fetch("/api/server-api-call", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              apiEndpoint: "/api/form-submit",
              baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
              options: {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: "Basic YWRtaW46YWRtaW5AMTIz",
                },
                body: JSON.stringify(payload),
              },
            }),
          });
      
          const result = await response.json();
      
          if (response.ok) {
            console.log("Success:", result);
            alert("Successfully signed up for alerts!");
          } else {
            console.error("Error from server:", result);
            alert("Failed to submit form. Please try again.");
          }
        } catch (error) {
          console.error("Error submitting form:", error);
          alert("Something went wrong. Please try again.");
        }
      };
      

    return (<>
        <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center", alignContent: "center", maxWidth: "670px" }}>
            <Typography variant='h2' className='text-global h2' sx={{ mb: 1.5 }}>{"Want more content?"}</Typography>
            <Typography className='text-gray para-1'>{"Stay in touch with the latest happenings at Dr.Reddy’s through our Newsroom "}</Typography>
            <Box component={"form"} onSubmit={handleSubmit(handleFormSubmit)} className='personal-information-detail' sx={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", mt: 5 }}>
                <Box className="enquiry-card" sx={{ width: "100%" }}>
                    <Box className='personal-info'>
                        <Controller
                            name="fullName"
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
                                    error={!!errors.fullName}
                                    helperText={errors.fullName?.message}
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
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                    <CustomButton
                        type='submit'
                        variant="primary_button"
                        isDisabled={(isSubmitting || fullName === "" || email === "")}
                    >
                        {"Register for a visit"}
                    </CustomButton>
                </Box>
            </Box>

        </Box>
    </>);
}

function SampleFooterForm2() {

    return (<>
        <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center", maxWidth: "670px" }}>
            <Typography variant='h2' className='h2 text-global font-weight-400' sx={{ mb: 1.5 }}>{"Invest in the future of medicine"}</Typography>
            <Typography className='text-gray para-1 font-weight-400'>{"Be a part of our long-term growth strategy as we work to improve access, drive innovation, and reach 1.5 billion patients by 2030."}</Typography>

            <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 5 }}>
                <CustomButton variant="primary_button">{"Investors Page"}</CustomButton>
                <CustomButton variant="link_cta">{"Financial Reports"}</CustomButton>
            </Box>

        </Box>
    </>);
}

export {
    SampleFooterForm1,
    SampleFooterForm2
};

