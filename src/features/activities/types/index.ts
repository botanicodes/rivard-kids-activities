import { z } from 'zod';

export const LOCATIONS = ['inside', 'outside', 'anywhere'] as const;
export const CATEGORIES = ['active', 'creative', 'brainy', 'games', 'building'] as const;

export const activitySchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'id must be kebab-case'),
  title: z.string().min(1),
  emoji: z.string().min(1),
  location: z.enum(LOCATIONS),
  category: z.enum(CATEGORIES),
});

export const activitiesFileSchema = z.object({
  activities: z
    .array(activitySchema)
    .min(1)
    .refine((list) => new Set(list.map((a) => a.id)).size === list.length, {
      message: 'Every activity needs a unique id',
    }),
});

export type Activity = z.infer<typeof activitySchema>;
export type ActivityLocation = Activity['location'];
export type LocationFilter = 'any' | Exclude<ActivityLocation, 'anywhere'>;
