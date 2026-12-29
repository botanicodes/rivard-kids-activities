import { queryOptions, useQuery } from '@tanstack/react-query';

import { env } from '@/config/env';
import { api } from '@/lib/api-client';

import { activitiesFileSchema, type Activity } from '../types';

export const getActivities = async (): Promise<Activity[]> => {
  const data = await api.get(env.ACTIVITIES_URL);
  return activitiesFileSchema.parse(data).activities;
};

export const getActivitiesQueryOptions = () =>
  queryOptions({
    queryKey: ['activities'],
    queryFn: getActivities,
  });

export const useActivities = () => useQuery(getActivitiesQueryOptions());
