import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createProcess } from "../services/processService";

export default function useCreateProcess() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: createProcess,

        onSuccess: () => {

            queryClient.invalidateQueries({

                queryKey: ["processes"],

            });

        },

    });

}