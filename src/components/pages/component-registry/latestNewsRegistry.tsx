import NewsRoomBannerSection, { NewsRoomBannerSectionProps } from "@/components/pages/newsroom/banner-section";
import NewsRoomHeroSection, { NewsRoomHeroSectionProps } from "../newsroom/hero-section";
import LatestNewsCardSection from "../latest-news/LatestNewsCardSection";

export type LatestNewsRegistry =
    { fields: NewsRoomHeroSectionProps & { identifier: "hero_banner_latest_news" } } |
    { fields: NewsRoomBannerSectionProps & { identifier: "miscellaneous_latest_news" } };

export const LatestNewsComponentMap = {
    hero_banner_latest_news: NewsRoomHeroSection,
    newsroom_tabs_latest_news: LatestNewsCardSection,
    miscellaneous_latest_news: NewsRoomBannerSection,
} as const;