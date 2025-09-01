// components/BcBackgroundIframe.tsx
"use client";
type Props = {
  videoId: string;  // from Drupal
  className?: string;
  title?: string;
};

export default function BcBackgroundIframe({
  videoId,
  className,
  title = "Background video",
}: Props) {

  const account = process.env.NEXT_PUBLIC_BRIGHTCOVE_ACCOUNT_ID as string;
  const playerId = process.env.NEXT_PUBLIC_BRIGHTCOVE_PLAYER_ID as string;

  const src = `https://players.brightcove.net/${account}/${playerId}_default/index.html?videoId=${encodeURIComponent(videoId)}&autoplay&muted&playsinline&loop`;
  return (<>
    <iframe
      className={className}
      src={src}
      allow="autoplay; encrypted-media"
      allowFullScreen
      title={title}
      loading="lazy"
    />
  </>);
}