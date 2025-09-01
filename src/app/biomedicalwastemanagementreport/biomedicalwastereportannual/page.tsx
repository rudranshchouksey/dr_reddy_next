
'use client';

import React from 'react';
import BioMedicalAnnual from "@/components/pages/investor-new/new-components/BioMedicalAnnual";
import CookieWrapper from "@/components/pages/investor-new/new-components/CookieWrapper";

const mockLocation = {
  hash: ''
};

export default function Page() {
  return (
    <CookieWrapper>
      <BioMedicalAnnual location={mockLocation} />
    </CookieWrapper>
  );
}
