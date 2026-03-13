import { useQueryClient } from "@tanstack/react-query";
import {
  useGetAlerts as useGeneratedGetAlerts,
  useCreateAlert as useGeneratedCreateAlert,
  useDismissAlert as useGeneratedDismissAlert,
  getGetAlertsQueryKey,
} from "@workspace/api-client-react";

export function useAlerts() {
  return useGeneratedGetAlerts();
}

export function useCreateAlert() {
  const queryClient = useQueryClient();
  const mutation = useGeneratedCreateAlert({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetAlertsQueryKey() });
      },
    },
  });
  return mutation;
}

export function useDismissAlert() {
  const queryClient = useQueryClient();
  const mutation = useGeneratedDismissAlert({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetAlertsQueryKey() });
      },
    },
  });
  return mutation;
}
