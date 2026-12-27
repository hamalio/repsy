import { useMutation } from "@tanstack/react-query"
import axios from "axios"
import { PracticeAnswer } from "@/types/questions"
import { API_BASE_URL } from "@/constants/api"

export const useAnswerQuestionMutation = (initData: string | undefined) => {
    return useMutation({
        mutationFn: async ({ questionId, optionId }: { questionId: number, optionId: number }) => {
            const result = await axios.post(
                `${API_BASE_URL}/api/questions/${questionId}/answer`,
                { option_id: optionId },
                {
                    headers: {
                        Authorization: `Bearer ${initData}`,
                    },
                },
            )
            return result.data as PracticeAnswer
        },
    })
}
