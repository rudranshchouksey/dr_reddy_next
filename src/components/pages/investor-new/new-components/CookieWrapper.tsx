'use client';

import { CookiesProvider } from 'react-cookie';
import React from 'react';

export default function CookieWrapper({ children }: { children: React.ReactNode }) {
  return <CookiesProvider>{children}</CookiesProvider>;
}
