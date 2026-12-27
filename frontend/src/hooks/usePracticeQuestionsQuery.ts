import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { PracticeQuestion } from "@/types/questions"
import { API_BASE_URL } from "@/constants/api"

export const usePracticeQuestionsQuery = (initData: string | undefined, slug: string) => {
    return useQuery({
        queryKey: ["practice", slug],
        queryFn: async () => {
            const result = await axios.get(`${API_BASE_URL}/api/topics/${slug}/practice`, {
                headers: {
                    Authorization: `Bearer ${initData}`,
                },
            })
            return result.data as PracticeQuestion[]
        },
        enabled: !!initData,
        staleTime: Infinity,
        gcTime: 0,
    })
}
