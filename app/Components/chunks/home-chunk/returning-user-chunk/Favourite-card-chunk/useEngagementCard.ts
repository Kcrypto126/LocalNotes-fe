import type { userListDTO } from './../../../../../http/list-api/types';
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import listService from "~/http/list-api/list.service";



const useEngagement = (dto:userListDTO) => {         
  const {data:list, isLoading, error} = useSWR(
    "listService.fetchUsersLists" + 1,
    SWRFetcher(()=>
    listService.fetchUserLists(dto))
  )
  if(list){
    console.log(list.data)
    console.log(list)
    
  }
  return { list:list?.data, isLoading, error, };
};
export default useEngagement