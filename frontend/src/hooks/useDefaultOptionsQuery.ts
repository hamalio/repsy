import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { QuestionOption } from "@/types/questions"
import { API_BASE_URL } from "@/constants/api"

export const useDefaultOptionsQuery = (initData: string | undefined, topicId: number) => {
    return useQuery({
        queryKey: ["admin", "topics", topicId, "default-options"],
        queryFn: async () => {
            const result = await axios.get(`${API_BASE_URL}/api/admin/topics/${topicId}/default-options`, {
                headers: {
                    Authorization: `Bearer ${initData}`,
                },
            })
            return result.data as QuestionOption[]
        },
        enabled: !!initData,
    })
}
