"use client";

import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import CustomAutocomplete, { OptionType } from "@/components/common/ui/CustomAutocomplete";
import CustomTextField from "@/components/common/ui/TextField";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import "./Enquiry.scss";
import Button from "@/components/common/Button/Button";
import { motion } from "framer-motion";
import { useInViewOnce } from "@/lib/hooks/useInViewOnce";
import { fadeInUp } from "@/lib/constants/animation";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { useToast } from "@/lib/hooks/useToast";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { commonHeaders, formApiBaseUrl } from "@/lib/config/config";
import { FormIds } from "@/lib/constants/formIds";
import { AxiosError } from "axios";
import Link from "next/link";

const MotionBox = motion(Box);

type CountryOption = {
  code: string;
  label: string;
};

const countries: CountryOption[] = [
  { code: "+91", label: "India" },
  { code: "+1", label: "United States" },
  { code: "+44", label: "United Kingdom" },
  { code: "+81", label: "Japan" },
  { code: "+61", label: "Australia" },
];

const enquirySchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email"),
  phone: z
    .string()
    .min(5, "Phone number is too short")
    .refine((val: string) => {
      const phone = parsePhoneNumberFromString(val);
      return phone?.isValid();
    }, { message: "Invalid phone number" }),
  country: z
    .object(
      {
        code: z.string(),
        label: z.string(),
      },
      { required_error: "Country is required" }
    )
    .nullable(),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(1, "Message is required"),
});

type EnquiryForm = z.infer<typeof enquirySchema>;

const Postenquiry = () => {

  const { executeRecaptcha } = useGoogleReCaptcha();
  const { toast, ToastContainer } = useToast();
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<EnquiryForm>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      country: null,
      subject: "",
      message: "",
    },
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { ref, inView } = useInViewOnce(0.1);

  const onSubmit = async (formData: EnquiryForm) => {
    try {
      setIsSubmitting(true);
      if (!executeRecaptcha) {
        throw new Error("reCAPTCHA not yet loaded.");
      }

      const recaptchaToken = await executeRecaptcha(FormIds.FORM_ID_CONTACT_US_POST_ENQUIRY.form_id);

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
        ...FormIds.FORM_ID_CONTACT_US_POST_ENQUIRY,
        values: { ...formData, country: formData.country?.label },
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

      const message = apiResult?.message ?? "Your form has been submitted successfully.";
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
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <MotionBox ref={ref} {...fadeInUp(inView)} className="tabs-mobile-spacing">
      <ToastContainer />
      <Box className="enquiry-title">
        <Typography variant="h2" className="h2 text-global">
          Post an Enquiry
        </Typography>
        <Typography className="para-2 text-gray ">
          If you would like to send a query or comment, please fill out the form
          below
        </Typography>
      </Box>
      <Box component={"form"} onSubmit={handleSubmit(onSubmit)} className="personal-information-detail">
        <Box className="enquiry-card">
          <Typography variant="h3" className="h3 text-gray">
            Personal Information
          </Typography>
          <Box className="personal-info">
            <Controller
              name="first_name"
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
                  error={!!errors.first_name}
                  helperText={errors.first_name?.message}
                />
              )}
            />
          </Box>
          <Box className="">
            <Controller
              name="last_name"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  value={field.value}
                  onChange={field.onChange}
                  error={!!errors.last_name}
                  helperText={errors.last_name?.message}
                  placeholder="Surname"
                  inputClassName="para-2"
                  label="Last Name"
                  required
                  type="underline"
                />
              )}
            />
          </Box>
        </Box>
        <Box className="enquiry-card">
          <Typography variant="h3" className="h3 text-gray">
            Contact Information
          </Typography>
          <Box className="personal-info">
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  inputType="email"
                  value={field.value}
                  onChange={field.onChange}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  placeholder="example@email.com"
                  inputClassName="para-2"
                  label="Email"
                  required
                  type="underline"
                />
              )}
            />
          </Box>
          <Box className="personal-info">
            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  inputType="tel"
                  value={field.value}
                  onChange={field.onChange}
                  error={!!errors.phone}
                  helperText={errors.phone?.message}
                  placeholder="+00-1234567"
                  inputClassName="para-2"
                  label="Phone Number"
                  required
                  type="underline"
                />
              )}
            />
          </Box>
          <Box className="">
            <Controller
              name="country"
              control={control}
              render={({ field }) => (
                <CustomAutocomplete
                  {...field}
                  options={countries}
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
        <Box className="enquiry-card enquiry-card-last-child">
          <Typography variant="h3" className="h3 text-gray">
            Message
          </Typography>
          <Box className="personal-info">
            <Controller
              name="subject"
              control={control}
              render={({ field }) => (
                <CustomTextField
                  value={field.value}
                  onChange={field.onChange}
                  error={!!errors.subject}
                  helperText={errors.subject?.message}
                  placeholder="Purpose of contacting"
                  inputClassName="para-2"
                  label="Subject"
                  required
                  type="underline"
                />
              )}
            />
          </Box>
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
          {errors.message && (
            <p className="text-danger para-3">{errors.message.message}</p>
          )}
        </Box>
        <Box sx={{ mt: { xs: 3, md: 5 }, mb: 2 }}>
          <Typography variant="body2" className="para-3 text-gray">
            To understand how we handle your personal information when you reach out to us,
            please visit our{" "}
            <Link
              href="https://privacy.drreddys.com/#/notices/5f549ef7-eaa2-4dfd-8134-e5da45388fe8"
              target="_blank"
              rel="noopener noreferrer"
            >
              Website Privacy Notice
            </Link>.
          </Typography>
        </Box>
        <Button
          type="submit"
          variant="primary_button"
          isDisabled={isSubmitting}
        >
          {`Submit Form`}
        </Button>
      </Box>
    </MotionBox>
  );
};

export default Postenquiry;
