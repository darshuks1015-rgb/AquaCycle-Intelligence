import { useQuery } from "@tanstack/react-query";
import api from "../api/sensorApi";


const fetchHistory = async () => {
  const { data } = await api.get("/sensor/history");
  return data.data;
};

export default function useSensorHistory() {
  return useQuery({
    queryKey: ["sensor-history"],
    queryFn: fetchHistory,
    refetchInterval: 5000,
  });
}