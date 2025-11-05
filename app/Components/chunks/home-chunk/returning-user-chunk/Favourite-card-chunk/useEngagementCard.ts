import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import homeService from "~/http/list-api/home.service";
import type { ActivitiesDAO } from "~/http/list-api/type";


const useEngagement = () => {         
  const {data:list, isLoading, error} = useSWR(
    "homeService.fetchList" + 1,
    SWRFetcher(()=>
    homeService.fetchLists())
  )
  if(list){
    console.log(list.data)
    console.log(list)
    
  }
  return { list:list?.data, isLoading, error, };
};
export default useEngagement