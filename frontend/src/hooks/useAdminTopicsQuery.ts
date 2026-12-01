import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { AdminTopic } from "@/types/topics"
import { API_BASE_URL } from "@/constants/api"

export const useAdminTopicsQuery = (initData: string | undefined) => {
    return useQuery({
        queryKey: ["admin", "topics"],
        queryFn: async () => {
            const result = await axios.get(`${API_BASE_URL}/api/admin/topics`, {
                headers: {
                    Authorization: `Bearer ${initData}`,
                },
            })
            return result.data as AdminTopic[]
        },
        enabled: !!initData,
    })
}
