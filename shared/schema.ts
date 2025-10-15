import { z } from "zod";

// Slide schema for the birthday slideshow
export const slideSchema = z.object({
  id: z.number(),
  imageUrl: z.string(),
  title: z.string(),
  paragraph: z.string(),
  caption: z.string().optional(),
});

export type Slide = z.infer<typeof slideSchema>;

// Music track schema
export const musicTrackSchema = z.object({
  id: z.number(),
  title: z.string(),
  artist: z.string(),
  url: z.string(),
});

export type MusicTrack = z.infer<typeof musicTrackSchema>;
