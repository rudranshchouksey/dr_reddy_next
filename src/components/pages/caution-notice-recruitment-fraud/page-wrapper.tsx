import { Box, Typography } from '@mui/material';
import React from 'react';
import '../../pages/terms-of-use/style.scss';

type ContentSectionBlock = {
  type: "content_section_block";
  fields: {
    headline: string;
    identifier: string;
    description: string;
  };
};

export type CautionNoticeRecruitmentFraudPageProps = {
  content_sections: ContentSectionBlock[];
};

export default function CautionNoticeRecruitmentFraudPageWrapper({ content_sections }: CautionNoticeRecruitmentFraudPageProps) {
  return (<>
    <Box className='privacy-policy'>
      <Box className='terms-title'>
        <Typography variant='h1'>{content_sections?.[0]?.fields?.headline}</Typography>
      </Box>
      <Box className='term-condition-detail'>
        <Box className='caution-notice-detail'>
          <p className='new-p-tag-styling' dangerouslySetInnerHTML={{ __html: content_sections?.[0]?.fields?.description }} />
        </Box>
        <Box className='term-condition-information'>
          <Box className='general-protection'>
            <Typography variant='h3'>{content_sections?.[1]?.fields?.headline}</Typography>
            <p className='new-ul-tags-styling' dangerouslySetInnerHTML={{ __html: content_sections?.[1]?.fields?.description }} />
          </Box>
        </Box>
      </Box>
    </Box>
  </>);
};