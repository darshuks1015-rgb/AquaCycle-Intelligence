import api from "./sensorApi";

export const getAIAnalysis = async () => {
  const response = await api.get("/ai/analyze");
  return response.data;
};