import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { QuestionCount } from "@/types/questions"
import { API_BASE_URL } from "@/constants/api"

export const useQuestionCountsQuery = (initData: string | undefined, topicId: number) => {
    return useQuery({
        queryKey: ["admin", "topics", topicId, "questions", "counts"],
        queryFn: async () => {
            const result = await axios.get(`${API_BASE_URL}/api/admin/topics/${topicId}/questions/counts`, {
                headers: {
                    Authorization: `Bearer ${initData}`,
                },
            })
            return result.data as QuestionCount[]
        },
        enabled: !!initData,
    })
}
