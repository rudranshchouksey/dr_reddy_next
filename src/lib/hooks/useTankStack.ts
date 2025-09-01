import { useQuery, UseQueryOptions, QueryKey, UseQueryResult } from '@tanstack/react-query';

type UseTankStackProps<TData, TError = Error> = {
    queryKey: QueryKey;
    queryFn: () => Promise<TData>;
    options?: Omit<UseQueryOptions<TData, TError, TData, QueryKey>, 'queryKey' | 'queryFn'>;
};

export const useTankStack = <TData, TError = Error>({
    queryKey,
    queryFn,
    options,
}: UseTankStackProps<TData, TError>): UseQueryResult<TData, TError> => {
    return useQuery<TData, TError, TData, QueryKey>({
        queryKey,
        queryFn,
        ...options,
    });
};


