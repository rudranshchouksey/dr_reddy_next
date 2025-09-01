'use client';

import React from 'react';
import TopBanner from '@/components/common/TopBanner';

export type NewsRoomHeroSectionProps = {
  headline: string;
  title: string;
};

const NewsRoomHeroSection: React.FC<NewsRoomHeroSectionProps> = ({ headline, title }) => {
  return (
    <TopBanner
      title={title}
      description={headline}
    />
  );
};

export default NewsRoomHeroSection;
