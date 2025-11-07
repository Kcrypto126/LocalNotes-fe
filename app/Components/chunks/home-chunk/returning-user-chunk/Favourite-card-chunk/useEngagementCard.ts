import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import listService from "~/http/list-api/list.service";


const useEngagement = () => {         
  const {data:list, isLoading, error} = useSWR(
    "listService.fetchList" + 1,
    SWRFetcher(()=>
    listService.fetchLists())
  )
  if(list){
    console.log(list.data)
    console.log(list)
    
  }
  return { list:list?.data, isLoading, error, };
};
export default useEngagement