import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateProcess } from "../services/processService";

export default function useUpdateProcess() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: ({ id, data }) => updateProcess(id, data),

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ["processes"],
            });

        },

    });

}