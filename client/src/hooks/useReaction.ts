import { useState } from 'react';
import { isAxiosError } from 'axios';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FetchService } from '../api/fetchService.ts';
import { getDeviceId, isReacted, markReacted, unmarkReacted } from '../features/examples/reactions.ts';

export function useReaction(id: number, initialCount: number, onReacted?: () => void) {
    const queryClient = useQueryClient();
    const [isActive, setIsActive] = useState(() => isReacted(id));

    const setActive = (value: boolean) => {
        if (value) markReacted(id);
        else unmarkReacted(id);
        setIsActive(value);
    };

    const mutation = useMutation({
        mutationFn: (remove: boolean) => {
            const service = new FetchService();
            return remove ? service.removeReaction(id, getDeviceId()) : service.addReaction(id, getDeviceId());
        },
        onSuccess: (_data, remove) => {
            setActive(!remove);
            if (!remove) onReacted?.();
            queryClient.invalidateQueries({ queryKey: ['examples'] });
            queryClient.invalidateQueries({ queryKey: ['example'] });
        },
        onError: (error, remove) => {
            if (!remove && isAxiosError(error) && error.response?.status === 409) setActive(true);
        },
    });

    const toggle = () => {
        if (mutation.isPending) return;
        mutation.mutate(isActive);
    };

    return {
        count: mutation.data?.reactions ?? initialCount,
        isActive,
        isPending: mutation.isPending,
        toggle,
    };
}
