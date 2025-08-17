import { api } from '@/lib/api';
import { useQuery } from '@tanstack/react-query';

export interface UseOneOptions {
  resource: string;
  id: string | number;
  enabled?: boolean;
}

export const useOne = <T,>({ resource, id, enabled = true }: UseOneOptions) => {
  return useQuery<T>({
    queryKey: [resource, id],
    queryFn: async () => {
      const response = await api.get<T>(`${resource}/${id}`);
      return response.data;
    },
    enabled: enabled && !!id,
    retry: 1,
  });
};
