import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { AdminQuestion, ChoiceQuestionCreate } from "@/types/questions"
import { API_BASE_URL } from "@/constants/api"

export const useCreateChoiceQuestionMutation = (initData: string | undefined, topicId: number) => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (question: ChoiceQuestionCreate) => {
            const result = await axios.post(
                `${API_BASE_URL}/api/admin/topics/${topicId}/questions/choice`,
                question,
                {
                    headers: {
                        Authorization: `Bearer ${initData}`,
                    },
                },
            )
            return result.data as AdminQuestion
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin", "topics", topicId, "questions"] })
        },
    })
}
