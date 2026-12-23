import { useQuery } from "@tanstack/react-query";
import api from "@/api/sensorApi";

const fetchAnalytics = async () => {

    const response = await api.get("/sensor/history");

    return response.data.data;

};

export default function useAnalytics(){

    return useQuery({

        queryKey:["analytics"],

        queryFn:fetchAnalytics,

        refetchInterval:5000,

    });

}