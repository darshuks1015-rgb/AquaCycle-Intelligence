
import { useQuery } from "@tanstack/react-query";
import api from "@/api/sensorApi";

export default function useAIAnalysis() {
  return useQuery({
    queryKey: ["ai-analysis"],
    queryFn: async () => {
      const response = await api.get("/ai/analyze");

      if (!response.data?.success || !response.data?.analysis) {
        throw new Error(
          response.data?.message || "AI analysis data was not returned."
        );
      }

      return response.data;
    },
    enabled: true,
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: 60_000,
  });
}
