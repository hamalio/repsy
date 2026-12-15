import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { AdminQuestion } from "@/types/questions"
import { API_BASE_URL } from "@/constants/api"

export const useAdminQuestionsQuery = (initData: string | undefined, topicId: number) => {
    return useQuery({
        queryKey: ["admin", "topics", topicId, "questions"],
        queryFn: async () => {
            const result = await axios.get(`${API_BASE_URL}/api/admin/topics/${topicId}/questions`, {
                headers: {
                    Authorization: `Bearer ${initData}`,
                },
            })
            return result.data as AdminQuestion[]
        },
        enabled: !!initData,
    })
}
