import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { SurveyResponse } from '../backend';

export function useGetAllResponses() {
  const { actor, isFetching } = useActor();

  return useQuery<SurveyResponse[]>({
    queryKey: ['responses'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllResponses();
    },
    enabled: !!actor && !isFetching,
  });
}
