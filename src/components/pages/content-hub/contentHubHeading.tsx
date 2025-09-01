'use client';

import TopBanner from "@/components/common/TopBanner";
import React from "react";

export type ContentHubHeadingProps = {
  subtitle: string,
  sub_headline: string,
  title: string
}

const ContentHubHeading = ({ subtitle, sub_headline, title }: ContentHubHeadingProps) => {
  return(
    <TopBanner
        title={title}
        description={sub_headline}
        tag={subtitle}
      />
  )
}

export default ContentHubHeading;