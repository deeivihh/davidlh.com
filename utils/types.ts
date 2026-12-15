export type Project = {
  title: string;
  description: string;
  href?: string;
  media: MediaItem[];
  awarded?: boolean;
  awarded_url?: string;
};

export type LikeItem = {
  title: string;
  category?: string;
  description: string;
  media?: MediaItem;
  href?: string;
};

export type ArticleItem = {
  title: string;
  category?: string;
  date?: string;
  description: string;
  media?: MediaItem;
  href?: string;
};

export type MediaItem = {
  type: "video" | "img" | "youtube";
  src: string;
  title?: string;
};

export type CarouselProps = {
  media: MediaItem[];
  setActive: (item: MediaItem) => void;
  renderMedia: (item: MediaItem, isMax?: boolean) => React.ReactNode;
  isVisible?: boolean;
};