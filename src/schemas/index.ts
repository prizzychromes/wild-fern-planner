import { z } from 'zod';

export const EventSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().min(1).max(120),
  date: z.string().datetime(),
  location: z.string().min(1).max(120).optional(),
  description: z.string().max(500).optional(),
});
export type Event = z.infer<typeof EventSchema>;

export const TimelineBlockSchema = z.object({
  id: z.string().uuid().optional(),
  event_id: z.string().uuid(),
  title: z.string().min(1).max(120),
  start_at: z.string().datetime(),
  end_at: z.string().datetime().optional(),
  notes: z.string().max(500).optional(),
});
export type TimelineBlock = z.infer<typeof TimelineBlockSchema>;

export const ShareLinkSchema = z.object({
  id: z.string().uuid().optional(),
  event_id: z.string().uuid(),
  url: z.string().url(),
  expires_at: z.string().datetime().optional(),
});
export type ShareLink = z.infer<typeof ShareLinkSchema>;
