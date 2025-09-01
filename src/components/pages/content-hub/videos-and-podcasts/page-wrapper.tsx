'use client'
import TopBanner from "@/components/common/TopBanner";
import NewsroomContentBlock from "../NewsroomContentBlock";
import VideosAndPodcastsTabs from "./VideosAndPodcastsTabs";

export default function VideosAndPodcastsPageWrapper() {
  return (<>
   <main>
    <TopBanner
            title="Videos & Podcasts"
            description="Hear the inner workings straight from our leaders and scientists"
  ></TopBanner>
<VideosAndPodcastsTabs></VideosAndPodcastsTabs>


  <NewsroomContentBlock></NewsroomContentBlock>
  </main>


  </>);
};