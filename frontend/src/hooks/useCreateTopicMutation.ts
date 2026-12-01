import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { AdminTopic, TopicCreate } from "@/types/topics"
import { API_BASE_URL } from "@/constants/api"

export const useCreateTopicMutation = (initData: string | undefined) => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (topic: TopicCreate) => {
            const result = await axios.post(
                `${API_BASE_URL}/api/admin/topics`,
                topic,
                {
                    headers: {
                        Authorization: `Bearer ${initData}`,
                    },
                },
            )
            return result.data as AdminTopic
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin", "topics"] })
        },
    })
}
