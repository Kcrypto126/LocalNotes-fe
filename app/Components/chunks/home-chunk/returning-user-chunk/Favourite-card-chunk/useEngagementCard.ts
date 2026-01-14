import type { listedDTO, userListDTO } from './../../../../../http/list-api/types';
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import listService from "~/http/list-api/list.service";



const useEngagement = (dto:listedDTO) => {         
  const {data:list, isLoading, error} = useSWR(
    "listService.fetchUsersLists" + 1,
    SWRFetcher(()=>
    listService.fetchLists(dto))
  )
  if(list){
    console.log(list.data)
    console.log(list)
    
  }
  return { list:list?.data, isLoading, error, };
};
export default useEngagement