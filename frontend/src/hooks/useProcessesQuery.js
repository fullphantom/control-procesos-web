import { useQuery } from "@tanstack/react-query";
import { getProcesses } from "../services/processService";

export default function useProcessesQuery(params) {

    return useQuery({

        queryKey: ["processes", params],

        queryFn: async () => {
            const response = await getProcesses(params);
            return response.data;
        },

        placeholderData: (previousData) => previousData,

    });

}