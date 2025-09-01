/* eslint-disable @next/next/no-img-element */
import { Avatar, Box, Grid, Typography } from '@mui/material';
import React from 'react'
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import Link from 'next/link';
import { Download } from 'lucide-react';
import { MediaGuidelinesTabFields, NewsTab } from '../NewsroomSectionTabs';
import { removeInternalPrefix } from '@/utils/normalizeUrls';
import Button from '@/components/common/Button/Button';

const MediaGuidelinesTab = ({ fields }: NewsTab) => {

  const Tabs_Details = fields as MediaGuidelinesTabFields;
  const Media_guidelineas_data = Tabs_Details.media_guidelineas_data[0];
  const Media_card_data = Media_guidelineas_data?.fields?.media[0];  

  return (
    <div className="tabs-mobile-spacing">
      <Grid container spacing={2}>
        <Grid size={{ lg: 6, xs: 12 }}>
          <Box className='media-guidelines-logo'>
            <img
              src={Media_guidelineas_data?.fields.icon}
              alt={`logo`}
            />
          </Box>
        </Grid>
        <Grid size={{ lg: 6, xs: 12 }}>
          <Box className='guidelines-description'>
            <Typography className='text-gray para-3'>{Media_guidelineas_data?.fields.headline}</Typography>
            <Box className='custom-btn guideline-btn'>
              <Button startIcon={<Download className='no-fill' />} endIcon={''} variant="primary_button" href={removeInternalPrefix(Media_guidelineas_data?.fields.ctas[0].url)}>{Media_guidelineas_data?.fields.ctas[0].title}</Button>
              {/* <Button startIcon={<Download />} href={removeInternalPrefix(Media_guidelineas_data?.fields.ctas[0].url)}>{Media_guidelineas_data?.fields.ctas[0].title}</Button> */}
              <Button startIcon={<Download className='no-fill' />} endIcon={''} variant="primary_button" href={removeInternalPrefix(Media_guidelineas_data?.fields.ctas[1].url)}>{Media_guidelineas_data?.fields.ctas[1].title}</Button>
              {/* <Button startIcon={<Download />} href={removeInternalPrefix(Media_guidelineas_data?.fields.ctas[0].url)}><span>{Media_guidelineas_data?.fields.ctas[1].title}</span></Button> */}
            </Box>
          </Box>
        </Grid>
      </Grid>

      <Box className='media-relations-card'>
        <h3 className='h3 text-global' dangerouslySetInnerHTML={{ __html: Media_card_data?.fields.headline }} />
        <Box className='investor-profile-card'>
          <Avatar
            alt={Media_card_data?.fields.name}
            src={Media_card_data?.fields.image}
            sx={{
              width: { xs: 80, md: 140 },
              height: { xs: 80, md: 140 }
            }}
          />
          <Box className='investor-profile-detail'>
            <Typography variant='h3' className='text-global para-1'>{Media_card_data?.fields.name}</Typography>
            <Typography className='text-gray para-3'>{Media_card_data?.fields.designation}</Typography>
            <Box className='investor-realations-team'>
              {Media_card_data?.fields?.phone && (
                <Link href={`tel:${Media_card_data?.fields?.phone ?? ""}`} className='para-3 text-primary'>
                  <CallOutlinedIcon />
                  <span>{Media_card_data?.fields?.phone}</span>
                </Link>
              )}
              {Media_card_data?.fields.email && (
                <Link href={`mailto:${Media_card_data?.fields.email ?? ""}`} className='para-3 text-primary'>
                  <EmailOutlinedIcon />
                  <span>{Media_card_data?.fields.email}</span>
                </Link>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </div>
  )
}

export default MediaGuidelinesTab;