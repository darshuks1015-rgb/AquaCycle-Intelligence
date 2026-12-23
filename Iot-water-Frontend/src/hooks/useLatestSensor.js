import { useQuery } from "@tanstack/react-query";
import api from "../api/sensorApi";

const fetchLatestSensor = async () => {
    const response = await api.get("/sensor/latest");
    return response.data.data;
};

export default function useLatestSensor() {
    return useQuery({
        queryKey: ["latestSensor"],
        queryFn: fetchLatestSensor,

        refetchInterval: 5000,
    });
}