import { api } from '@/lib/api';
import { useQuery } from '@tanstack/react-query';

export interface Sorter<TFields extends string = string> {
  field: TFields;
  order: 'asc' | 'desc';
}

export interface Pagination {
  page: number;
  pageSize: number;
}

export interface UseListOptions<
  TFilters = Record<string, any>,
  TMeta = Record<string, any>,
  TSorters extends Sorter[] = Sorter[]
> {
  filters?: TFilters;
  sorters?: TSorters;
  pagination?: Pagination;
  meta?: TMeta;
}

export const useList = <
  T,
  TFilters = Record<string, any>,
  TMeta = Record<string, any>,
  TSorters extends Sorter[] = Sorter[]
>({
  resource,
  filters,
  pagination,
  sorters,
  meta,
}: {
  resource: string;
  filters?: TFilters;
  pagination?: Pagination;
  sorters?: TSorters;
  meta?: TMeta;
}) => {
  return useQuery<T>({
    queryKey: [resource, { filters, sorters, pagination, meta }],
    queryFn: async () => {
      const query: Record<string, any> = {};

      if (filters) query.filters = JSON.stringify(filters);
      if (sorters) query.sorters = JSON.stringify(sorters);
      if (pagination) query.pagination = JSON.stringify(pagination);
      if (meta) query.meta = JSON.stringify(meta);

      const res = await api.get<T>(resource, { params: query });
      return res.data;
    },
  });
};
