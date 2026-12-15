import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { AdminOption } from "@/types/questions"
import { API_BASE_URL } from "@/constants/api"

export const useCreateDefaultOptionsMutation = (initData: string | undefined, topicId: number) => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (options: string[]) => {
            const result = await axios.post(
                `${API_BASE_URL}/api/admin/topics/${topicId}/default-options`,
                { options },
                {
                    headers: {
                        Authorization: `Bearer ${initData}`,
                    },
                },
            )
            return result.data as AdminOption[]
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin", "topics", topicId, "default-options"] })
        },
    })
}
