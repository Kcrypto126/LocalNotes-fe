import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import listService from "~/http/list-api/list.service";
import recommendationsService from "~/http/recommendations-api/recommendations.service";


interface UseProfileParams {
  category?: string;
}

const useProfile = ({ category = "my-lists" }: UseProfileParams = {}) => {

  const fetchFunction = category === "my-lists" 
    ? () => listService.fetchLists()
    : () => listService.fetchOtherLists({category}); 

  
  const { data: list, isLoading, error } = useSWR(
    category ? `listService.${category}` : null, 
    SWRFetcher(fetchFunction)
  );

  if (list) {
    console.log("List data:", list.data);
    console.log("Full list:", list);
  }

  return { 
    list: list?.data, 
    isLoading, 
    error 
  };
};

const useSimilarUsers = (userId:string) =>{
    const {data, isLoading, error} = useSWR(
    "recommendationsService.fetchSimilarUsers" + 1,
    SWRFetcher(()=>
    recommendationsService.fetchSimilarUsers(userId))
  )
  if(data){
    console.log(data)
    
  }
  return { similarUsers:data?.data, isLoading, error, };
}

export {useProfile, useSimilarUsers};