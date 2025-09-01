import ContentHubHeading, {ContentHubHeadingProps} from '../content-hub/contentHubHeading';
import VideosAndPodcastsTabs from '../content-hub/videos-and-podcasts/VideosAndPodcastsTabs'
import FooterCard, { FooterCardProps } from "@/components/common/cards/FooterCard";


export type VideoPodcastRegistry =
{ fields: ContentHubHeadingProps & { identifier: "hero_banner_video_and_podcast" } }
| { fields: FooterCardProps & { identifier: "footer_card_video_and_podcast" } }

export const VideoPodcastComponentMap = {
  hero_banner_video_and_podcast: ContentHubHeading,
  tabs_video_and_podcast: VideosAndPodcastsTabs,
  footer_card_video_and_podcast: FooterCard
} as const;
