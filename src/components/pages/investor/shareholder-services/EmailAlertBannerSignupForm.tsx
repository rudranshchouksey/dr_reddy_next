"use client";

import React from 'react';
import { Box, Typography } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import FooterCard from '@/components/common/Headers/FooterCard';
import CustomButton from "@/components/common/Button/Button";
import CustomTextField from '@/components/common/ui/TextField';

import '@/assets/styles/banner-section.scss';
import '@/components/pages/contact-us/Enquiry.scss';

// Schema for form validation with trimming
const emailAlertFormSchema = z.object({
  fullName: z.string().trim().min(1, 'Name is required'),
  emailAddress: z.string().trim().email('Invalid email'),
  organizationName: z.string().trim().min(1, 'Organization name is required'),
});

type EmailAlertFormFields = z.infer<typeof emailAlertFormSchema>;

const EmailAlertBannerSignupForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<EmailAlertFormFields>({
    resolver: zodResolver(emailAlertFormSchema),
    defaultValues: {
      fullName: '',
      emailAddress: '',
      organizationName: '',
    },
  });

  const fullName = watch("fullName");
  const emailAddress = watch("emailAddress");
  const organizationName = watch("organizationName");

  const handleFormSubmit = async (formData: EmailAlertFormFields) => {
    const payload = {
      form_id: "sign_up",
      values: {
        fullName: formData.fullName,
        email: formData.emailAddress,
        organizationName: formData.organizationName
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
  
  

  return (
    <FooterCard>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          textAlign: "center",
          alignContent: "center",
          maxWidth: "670px",
        }}
      >
        <Typography variant='h2' className='text-global h2' sx={{ mb: 1.5 }}>
          Sign up for email alerts
        </Typography>
        <Typography className='text-gray para-1'>
          Get updates sent to your inbox about
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit(handleFormSubmit)}
          className="personal-information-detail"
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            mt: 5,
          }}
        >
          <Box className="enquiry-card" sx={{ width: "100%", mb: "40px !important" }}>
            {/* Full Name */}
            <Box className="personal-info" sx={{ mb: { xs: "28px !important", lg: "31px !important" } }}>
              <Controller
                name="fullName"
                control={control}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    placeholder="Full Name"
                    label="Name Surname"
                    inputClassName="para-2"
                    type="underline"
                    required
                    error={!!errors.fullName}
                    helperText={errors.fullName?.message}
                  />
                )}
              />
            </Box>

            {/* Email */}
            <Box className="personal-info" sx={{ mb: { xs: "28px !important", lg: "31px !important" } }}>
              <Controller
                name="emailAddress"
                control={control}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    placeholder="example@gmail.com"
                    label="Email Address"
                    inputClassName="para-2"
                    type="underline"
                    required
                    error={!!errors.emailAddress}
                    helperText={errors.emailAddress?.message}
                  />
                )}
              />
            </Box>

            {/* Organization */}
            <Box className="personal-info">
              <Controller
                name="organizationName"
                control={control}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    placeholder="Company name"
                    label="Organization"
                    inputClassName="para-2"
                    type="underline"
                    required
                    error={!!errors.organizationName}
                    helperText={errors.organizationName?.message}
                  />
                )}
              />
            </Box>
          </Box>

          {/* Submit Button */}
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <CustomButton
              type="submit"
              variant="primary_button"
              isDisabled={isSubmitting || fullName.trim() === "" || emailAddress.trim() === "" || organizationName.trim() === ""}
            >
              Sign Up
            </CustomButton>
          </Box>
        </Box>
      </Box>
    </FooterCard>
  );
};

export default EmailAlertBannerSignupForm;