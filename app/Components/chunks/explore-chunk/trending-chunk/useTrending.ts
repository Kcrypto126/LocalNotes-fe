import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import listService from "~/http/list-api/list.service";

const useTrending = () =>{
    const {data:trendingLists, isLoading, error} = useSWR(
        "listService.fetchTrendingLists" + 1,
        SWRFetcher(()=>
        listService.fetchTrendingLists()
        )
    )
    return{trendingLists:trendingLists?.data, isLoading, error}
}

export default useTrending;