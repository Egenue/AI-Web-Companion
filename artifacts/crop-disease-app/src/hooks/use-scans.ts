import { useQueryClient, useMutation } from "@tanstack/react-query";
import {
  useGetScans as useGeneratedGetScans,
  useGetScan as useGeneratedGetScan,
  getGetScansQueryKey,
} from "@workspace/api-client-react";

export function useScans() {
  return useGeneratedGetScans();
}

export function useScan(id: number) {
  return useGeneratedGetScan(id, { query: { enabled: !!id } });
}

export function useCreateScan() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (formData: FormData) => {
      const res = await fetch("/api/scans", {
        method: "POST",
        body: formData,
        // Don't set Content-Type header; browser will set it to multipart/form-data with boundary
      });
      
      if (!res.ok) {
        let errorMessage = "Failed to upload scan";
        try {
          const errData = await res.json();
          errorMessage = errData.error || errorMessage;
        } catch (e) {
          // ignore parsing error
        }
        throw new Error(errorMessage);
      }
      
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getGetScansQueryKey() });
    },
  });
}
