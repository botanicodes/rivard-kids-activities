import { z } from 'zod';

export const LOCATIONS = ['inside', 'outside', 'anywhere'] as const;
export const CATEGORIES = ['active', 'creative', 'brainy', 'games', 'building'] as const;

/** Fields shared by everything the picker can land on (activities and chores). */
export const pickItemSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'id must be kebab-case'),
  title: z.string().min(1),
  emoji: z.string().min(1),
});

export const activitySchema = pickItemSchema.extend({
  location: z.enum(LOCATIONS),
  category: z.enum(CATEGORIES),
});

export const choreSchema = pickItemSchema;

const uniqueIds = <T extends { id: string }>(list: T[]) =>
  new Set(list.map((item) => item.id)).size === list.length;

export const activitiesFileSchema = z.object({
  activities: z
    .array(activitySchema)
    .min(1)
    .refine(uniqueIds, { message: 'Every activity needs a unique id' }),
});

export const choresFileSchema = z.object({
  chores: z
    .array(choreSchema)
    .min(1)
    .refine(uniqueIds, { message: 'Every chore needs a unique id' }),
});

export type PickItem = z.infer<typeof pickItemSchema>;
export type Activity = z.infer<typeof activitySchema>;
export type Chore = z.infer<typeof choreSchema>;
export type ActivityLocation = Activity['location'];
export type LocationFilter = 'any' | Exclude<ActivityLocation, 'anywhere'>;
export type PickerMode = 'fun' | 'chores';
