import { ArticleItem, LikeItem, MediaItem, Project } from "@/utils/types";

// projects go here
export const products: Project[] = [
  {
    title: "¿Me puedo quedar?",
    description:
      "A web platform that helps people evaluate whether a municipality in Castilla y León fits their needs by combining public data on services, connectivity, education, healthcare, housing, and local opportunities.",
    href: "https://mepuedoquedar.es",
    media: [
      { type: "video", src: "/projects/mepuedoquedar-es/video.mp4" },
      { type: "img", src: "/projects/mepuedoquedar-es/0.jpg" },
      { type: "img", src: "/projects/mepuedoquedar-es/1.jpg" },
      { type: "img", src: "/projects/mepuedoquedar-es/2.jpg" },
    ] as MediaItem[],
    awarded: true,
    awarded_url: "https://datosabiertos.jcyl.es/web/jcyl/RISP/es/Plantilla100/1285697919826/_/_/_",
  },
  {
    title: "Dione",
    description:
      "A platform designed to simplify how people interact with AI. Whether you're a developer, researcher, or just curious, Dione lets you discover, preview, and install AI apps instantly, without the need for complex setup or infrastructure.",
    href: "https://github.com/dioneapp/dioneapp",
    media: [
      { type: "img", src: "/projects/dione/0.jpg" },
      { type: "video", src: "/projects/dione/video.mp4" },
      { type: "img", src: "/projects/dione/1.jpg" },
      { type: "img", src: "/projects/dione/2.jpg" },
      { type: "img", src: "/projects/dione/3.jpg" },
    ] as MediaItem[],
  },
  {
    title: "Applio",
    description:
      "A powerful voice conversion tool focused on simplicity, quality, and performance. Applio offers a straightforward platform for high-quality voice transformations. Its flexible design allows for customization through plugins and configurations, catering to a wide range of projects.",
    href: "https://github.com/iahispano/Applio",
    media: [
      { type: "img", src: "/projects/applio/1.jpg" },
      { type: "img", src: "/projects/applio/2.jpg" }
    ] as MediaItem[],
  },
];
export const coursework: Project[] = [
    {
    title: "Cafume",
    description:
      `Was a project focused on creating an innovative product, building a brand around it, designing merchandise, and exploring its commercial potential. The idea behind Cafume was to combine café (coffee) and perfume, creating a crazy yet creative concept that blends fragrance with food flavoring.`,
    media: [
      { type: "img", src: "/projects/cafume/1.jpg" },
      { type: "img", src: "/projects/cafume/2.jpg" },
      { type: "img", src: "/projects/cafume/3.jpg" }
    ] as MediaItem[],
  },
];

// likes go here
export const likes: LikeItem[] = [
  {
    title: "Anthropic — Keep Thinking with Claude",
    category: "Campaigns",
    description:
      "A campaign that turns “having a problem” into a reason for optimism.",
    media: {
      type: "youtube",
      src: "FDNkDBNR7AM",
      title: "Anthropic — Keep Thinking with Claude",
    },
  },
  {
    title: "Andalucía — Andalusian Crush",
    category: "Campaigns",
    description:
      "A tourism campaign that turns a destination into an irresistible warning.",
    media: {
      type: "youtube",
      src: "oTtD6zoT-EA",
      title: "Andalucía — Andalusian Crush",
    },
  }
];

// articles go here
export const articles: ArticleItem[] = [
];