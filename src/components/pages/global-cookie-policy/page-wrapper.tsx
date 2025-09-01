import { Box, Typography } from '@mui/material';
import React from 'react';
import '../../pages/terms-of-use/style.scss';

export type GlobalCookiePolicyPageProps = {
  content_sections: ContentSectionBlock[];
};

type ContentSectionBlock = {
  type: "content_section_block";
  fields: ContentSectionFields;
};

type ContentSectionFields = {
  headline?: string;
  description?: string;
  identifier: string;
  lists?: ListItem[];
};

type ListItem = {
  type: "list_items";
  fields: ListItemFields;
};

type ListItemFields = {
  title: string;
  description: string;
  identifier: string;
};

export default function GlobalCookiePolicyPageWrapper({ content_sections }: GlobalCookiePolicyPageProps) {
  return (<>
    <Box className='privacy-policy'>
      <Box className='terms-title'>
        <Typography variant='h1'>{content_sections?.[0]?.fields?.headline}</Typography>
      </Box>
      <Box className='term-condition-detail'>
        <Typography>{content_sections?.[1]?.fields?.headline}</Typography>
        <Typography>
          <Box dangerouslySetInnerHTML={{ __html: content_sections?.[1]?.fields?.description as string }} />
        </Typography>
        {content_sections?.[1]?.fields?.lists?.map((item, index) => (
          <Box key={index} className='term-condition-information'>
            <Typography variant='h2'>{item.fields.title}</Typography>
            <p dangerouslySetInnerHTML={{ __html: item.fields.description }} />
          </Box>
        ))}
      </Box>
    </Box>
  </>);
};