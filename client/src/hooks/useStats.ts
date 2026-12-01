import { useQuery } from '@tanstack/react-query';
import { FetchService } from '../api/fetchService.ts';
import type { Stats } from '../types/types.ts';

const EMPTY_STATS: Stats = { total: 0, good: 0, partial: 0, bad: 0 };

export function useStats() {
    const { data } = useQuery({
        queryKey: ['stats'],
        queryFn: () => new FetchService().getExamples(),
        select: (response) => response.stats,
        refetchInterval: 30_000,
    });

    return data ?? EMPTY_STATS;
}
