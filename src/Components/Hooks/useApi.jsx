import { useQuery } from '@tanstack/react-query';
import { apiGet } from '../../utils/apiClient';

export default function useApi(endPoint) {
    return useQuery({
        queryKey: [endPoint],
        queryFn: () => apiGet(`/${endPoint}`),

        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    });
}
