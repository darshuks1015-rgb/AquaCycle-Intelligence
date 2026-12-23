import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const API = "/api/sensor";

const fetchHistory = async () => {
  const { data } = await axios.get(`${API}/history`);
  return data.data;
};

export default function useSensorHistory() {
  return useQuery({
    queryKey: ["sensor-history"],
    queryFn: fetchHistory,
    refetchInterval: 5000,
  });
}