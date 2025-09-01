import { Box, Typography } from '@mui/material';
import React from 'react';
import './style.scss';
// import data from '@/components/mock-data/privecy-pages';

export type ContentWrapper = {
  content_sections: ContentSectionBlock[];
};

export type ContentSectionBlock = {
  type: 'content_section_block';
  fields: SectionFields;
};

export type SectionFields = {
  headline: string;
  identifier: string;
  description?: string;
  title?: string;
  lists?: ListItem[];
};

export type ListItem = {
  type: 'list_items';
  fields: {
    title: string;
    description: string;
    identifier: string;
  };
};

export default function TermsOfUsePageWrapper({ content_sections }: ContentWrapper) {
  return (<>
    <Box className='privacy-policy'>
      <Box className='terms-title'>
        <Typography variant='h1'>{content_sections?.[0].fields?.headline}</Typography>
      </Box>
      <Box className='term-condition-detail'>
        <Typography variant='h3'>{content_sections?.[1].fields?.description}</Typography>
        <Typography>{content_sections?.[2].fields?.description}</Typography>
        {content_sections.slice(3).map((term) => (
          term.fields?.lists?.map((ele, key) => (
            <Box key={key} className='term-condition-information'>
              <Typography variant='h2'>{ele.fields.title}</Typography>
              <Typography>{ele.fields.description}</Typography>
            </Box>
          ))
        ))}
      </Box>
    </Box>
  </>);
};