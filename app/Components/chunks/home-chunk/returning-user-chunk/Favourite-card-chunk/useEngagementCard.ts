import type { listedDTO, userListDTO } from './../../../../../http/list-api/types';
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import listService from "~/http/list-api/list.service";
import homeService from '~/http/home-api/home.service';
import type { categoriesItemDAO } from '~/http/home-api/type';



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
    const {
      data: categories,
      isLoading:categoriesLoading,
      error:categoriesError,
      
    } = useSWR(
      "homeSrevice.fetchCategories" + 1,
      SWRFetcher(() => homeService.fetchCategories())
    );

  return { list:list?.data, isLoading, error, categories, categoryNames: categories?.data?.map((c: categoriesItemDAO) => c.name) ?? [] };
};
export default useEngagement