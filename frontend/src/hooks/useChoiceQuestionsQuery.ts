import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { AdminQuestion, QuestionPurpose } from "@/types/questions"
import { API_BASE_URL } from "@/constants/api"

export const useChoiceQuestionsQuery = (
    initData: string | undefined,
    topicId: number,
    purpose: QuestionPurpose | undefined,
) => {
    return useQuery({
        queryKey: ["admin", "topics", topicId, "questions", "choice", purpose],
        queryFn: async () => {
            const result = await axios.get(`${API_BASE_URL}/api/admin/topics/${topicId}/questions/choice`, {
                params: { purpose },
                headers: {
                    Authorization: `Bearer ${initData}`,
                },
            })
            return result.data as AdminQuestion[]
        },
        enabled: !!initData && !!purpose,
    })
}
