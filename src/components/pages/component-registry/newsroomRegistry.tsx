import NewsroomTabsSection, { NewsroomTabsSectionProps } from "@/components/common/NewsroomSectionTabs";
import NewsRoomBannerSection, { NewsRoomBannerSectionProps } from "../newsroom/banner-section";
import NewsRoomHeroSection, { NewsRoomHeroSectionProps } from "../newsroom/hero-section";

export type NewsRoomRegistry =
  { fields: NewsRoomHeroSectionProps & { identifier: "hero_banner_newsroom" } } |
  { fields: NewsroomTabsSectionProps & { identifier: "newsroom_tabs_newsroom" } } |
  { fields: NewsRoomBannerSectionProps & { identifier: "miscellaneous_newsroom" } };

export const NewsRoomComponentMap = {
  hero_banner_newsroom: NewsRoomHeroSection,
  newsroom_tabs_newsroom: NewsroomTabsSection,
  miscellaneous_newsroom: NewsRoomBannerSection,
} as const;
