import type { Metadata } from "next";
import "../assets/styles/partials/next-variables.scss";
import "./globals.css";
import "../assets/styles/style.scss";
import "../assets/styles/common.scss";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Navbar from "@/components/layout/common/Navbar";
import Footer from "@/components/layout/common/Footer";
import QueryProvider from "@/lib/providers/query-provider";
import "../assets/styles/partials/typography.scss";
import GoogleReCaptchaWrapper from "@/lib/providers/google-recaptcha-provider";
import {
  getGlobalMenu,
  getSidebarMenu,
  getCountrySites,
} from "@/app/api/server-api-call/getMenu";
import HashRedirector from "@/components/common/HashRedirector";
import CookieConsentLoader from "@/components/common/CookieConsentLoader";
import { GoogleTagManager } from "@next/third-parties/google";
import { GTM_ID } from "@/lib/config/config";

export const metadata: Metadata = {
  title: "Dr. Reddy's - Good Health Can't Wait",
  description: "Accelerating access to affordable and innovative medicines",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [globalMenuData, sidebarMenuData, countrySitesData] = await Promise.all(
    [getGlobalMenu(), getSidebarMenu(), getCountrySites()]
  );

  return (
    <html lang="en">
      <head></head>
      <body>
        <GoogleTagManager gtmId={GTM_ID} />
        <HashRedirector />

        <GoogleReCaptchaWrapper>
          <QueryProvider>
            {/* <Navbar /> */}
            <Navbar
              globalMenuData={globalMenuData}
              countrySitesData={countrySitesData}
              sidebarMenuData={sidebarMenuData}
            />
            {children}
            <Footer />
          </QueryProvider>
        </GoogleReCaptchaWrapper>
        <CookieConsentLoader />
      </body>
    </html>
  );
}
