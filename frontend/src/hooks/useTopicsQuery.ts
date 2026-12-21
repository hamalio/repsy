import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { Topic } from "@/types/topics"
import { API_BASE_URL } from "@/constants/api"

export const useTopicsQuery = (initData: string | undefined) => {
    return useQuery({
        queryKey: ["topics"],
        queryFn: async () => {
            const result = await axios.get(`${API_BASE_URL}/api/topics`, {
                headers: {
                    Authorization: `Bearer ${initData}`,
                },
            })
            return result.data as Topic[]
        },
        enabled: !!initData,
    })
}
