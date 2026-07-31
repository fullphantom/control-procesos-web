import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteProcess } from "../services/processService";

export default function useDeleteProcess() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: deleteProcess,

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ["processes"],
            });

        },

    });

}