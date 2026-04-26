import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Flight } from "../backend.d";

export function useGetFlights() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Flight[]>({
    queryKey: ["flights"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFlights();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export type { Flight };
