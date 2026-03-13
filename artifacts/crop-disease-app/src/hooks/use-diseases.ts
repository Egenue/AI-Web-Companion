import {
  useGetDiseases as useGeneratedGetDiseases,
  useGetDisease as useGeneratedGetDisease,
} from "@workspace/api-client-react";

export function useDiseases() {
  return useGeneratedGetDiseases();
}

export function useDisease(id: number) {
  return useGeneratedGetDisease(id, { query: { enabled: !!id } });
}
