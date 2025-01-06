export type Filter = "off" | "low" | "medium" | "high";

export type Gif = {
  id: string;
  title: string;
  media_formats: {
    gif: {
      url: string;
      duration: number;
      preview: string;
      dims: [number, number];
      size: number;
    };
  };
  created: number;
  content_description: string;
  itemurl: string;
  url: string;
  tags: string[];
  flags: string[];
  hasaudio: boolean;
  content_description_source: string;
};
