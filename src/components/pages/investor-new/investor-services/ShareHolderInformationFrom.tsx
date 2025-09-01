'use client';

import * as React from 'react';
import {
  Typography,
  Box,
  TextField,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Button from '@/components/common/Button/Button';
import CustomTextField from '@/components/common/ui/TextField';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import ReddyTypography from '@/components/common/ReddyTypography';
import { useToast } from '@/lib/hooks/useToast';
import { FormIds } from '@/lib/constants/formIds';
import { commonHeaders, formApiBaseUrl } from '@/lib/config/config';
import { AxiosError } from 'axios';

const shareholderSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required'),
  lastName: z.string().trim().min(1, 'Last name is required'),
  email: z.string().trim().email('Invalid email'),
  mobile: z.string().trim().min(7, 'Mobile number is too short'),
  office: z.string().trim().min(1, 'Office/Residence is required'),
  pan: z.string().trim().min(1, 'PAN is required'),
  dpId: z.string().trim().min(1, 'DP ID/Folio No is required'),
  address: z.string().trim().min(1, 'Address is required'),
  mode: z.enum(['Physical', 'Electronic'], {
    required_error: 'Mode of holding is required',
  }),
});

type ShareholderFormData = z.infer<typeof shareholderSchema>;

export default function ShareholderForm() {

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ShareholderFormData>({
    resolver: zodResolver(shareholderSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      mobile: '',
      office: '',
      pan: '',
      dpId: '',
      address: '',
      mode: 'Physical',
    },
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const { toast, ToastContainer } = useToast();
  const { executeRecaptcha } = useGoogleReCaptcha();

  const onSubmit = async (formData: ShareholderFormData) => {
    try {
      setIsSubmitting(true);
      if (!executeRecaptcha) {
        throw new Error("reCAPTCHA not yet loaded.");
      }

      const recaptchaToken = await executeRecaptcha(FormIds.FORM_ID_INVESTOR_SECTION.form_id);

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
        ...FormIds.FORM_ID_INVESTOR_SECTION,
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

  return (<>
    <Box display="flex" flexDirection={{ xs: "column", lg: "row" }} alignItems={{ xs: "left", lg: "center" }} justifyContent="space-between" pb="60px" mx={{ xs: 2, lg: 0 }}>
      <ReddyTypography variant="H2">{"Shareholder Information"}</ReddyTypography>
    </Box>
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 7 }}
      mx={{ xs: 2, lg: 0 }}
    >
      <ToastContainer />
      <ReddyTypography variant="B1" fontWeight={700}>Name of the sole/first shareholder:</ReddyTypography>

      <Box display="flex" gap={10} flexDirection={{ xs: 'column', md: 'row' }}>
        <Controller
          name="firstName"
          control={control}
          render={({ field }) => (
            <CustomTextField
              {...field}
              label="First Name"
              placeholder="First Name"
              required
              error={!!errors.firstName}
              helperText={errors.firstName?.message}
              type="underline"
            />
          )}
        />
        <Controller
          name="lastName"
          control={control}
          render={({ field }) => (
            <CustomTextField
              {...field}
              label="Last Name"
              placeholder="Last Name"
              required
              error={!!errors.lastName}
              helperText={errors.lastName?.message}
              type="underline"
            />
          )}
        />
      </Box>

      <Box display="flex" gap={10} flexDirection={{ xs: 'column', md: 'row' }}>
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <CustomTextField
              {...field}
              inputType='email'
              label="Email"
              placeholder="Email"
              required
              error={!!errors.email}
              helperText={errors.email?.message}
              type="underline"
            />
          )}
        />
        <Controller
          name="mobile"
          control={control}
          render={({ field }) => (
            <CustomTextField
              {...field}
              inputType='tel'
              label="Mobile Number"
              placeholder="Mobile Number"
              required
              error={!!errors.mobile}
              helperText={errors.mobile?.message}
              type="underline"
            />
          )}
        />
      </Box>

      <Box display="flex" gap={10} flexDirection={{ xs: 'column', md: 'row' }}>
        <Controller
          name="office"
          control={control}
          render={({ field }) => (
            <CustomTextField
              {...field}
              label="Office/Residence"
              placeholder="Office/Residence"
              required
              error={!!errors.office}
              helperText={errors.office?.message}
              type="underline"
            />
          )}
        />
        <Controller
          name="pan"
          control={control}
          render={({ field }) => (
            <CustomTextField
              {...field}
              label="PAN"
              placeholder="PAN"
              required
              error={!!errors.pan}
              helperText={errors.pan?.message}
              type="underline"
            />
          )}
        />
      </Box>

      <Box display="flex" gap={10} flexDirection={{ xs: 'column', md: 'row' }}>
        <Controller
          name="dpId"
          control={control}
          render={({ field }) => (
            <CustomTextField
              {...field}
              label="DP ID/Folio No"
              placeholder="DP ID/Folio No"
              required
              error={!!errors.dpId}
              helperText={errors.dpId?.message}
              type="underline"
            />
          )}
        />

        <Controller
          name="mode"
          control={control}
          render={({ field }) => (
            <Box display="flex" alignItems="center" gap={3} width="100%">
              <Typography variant="body2">Mode of holding*</Typography>
              <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <input
                  type="radio"
                  value="Physical"
                  checked={field.value === 'Physical'}
                  onChange={() => field.onChange('Physical')}
                />
                Physical
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <input
                  type="radio"
                  value="Electronic"
                  checked={field.value === 'Electronic'}
                  onChange={() => field.onChange('Electronic')}
                />
                Electronic
              </label>
              {errors.mode && (
                <Typography color="error">{errors.mode.message}</Typography>
              )}
            </Box>
          )}
        />
      </Box>

      <Controller
        name="address"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Address"
            placeholder="Address"
            multiline
            rows={3}
            required
            fullWidth
            error={!!errors.address}
            helperText={errors.address?.message}
            variant="standard"
          />
        )}
      />

      <Box display={'flex'} gap={3} alignItems={'center'}>
        <Button type="submit" variant="primary_button" isDisabled={isSubmitting}>
          Submit
        </Button>
        <Button type="button" variant="link_cta" isDisabled={isSubmitting}>
          Cancel
        </Button>
      </Box>
    </Box>
  </>);
}
