import { queryOptions, useQuery } from '@tanstack/react-query';

import { env } from '@/config/env';
import { api } from '@/lib/api-client';

import { choresFileSchema, type Chore } from '../types';

export const getChores = async (): Promise<Chore[]> => {
  const data = await api.get(env.CHORES_URL);
  return choresFileSchema.parse(data).chores;
};

export const getChoresQueryOptions = () =>
  queryOptions({
    queryKey: ['chores'],
    queryFn: getChores,
  });

export const useChores = () => useQuery(getChoresQueryOptions());
