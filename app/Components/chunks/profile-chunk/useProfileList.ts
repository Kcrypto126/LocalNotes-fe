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

const useFollowingLists = ()=>{
  const {data, isLoading, error} = useSWR(
    "listService.fetchFollowingList" + 1,
    SWRFetcher(()=>
    listService.fethFollowingList())
  )
  return{followingList:data?.data, followingListLoading:isLoading, followingError:error}
}
const useSimilarLists = ()=>{
  const {data, isLoading, error} = useSWR(
    "listService.fetchFollowingList" + 1,
    SWRFetcher(()=>
    listService.fethSimilarList())
  )
    if(data){
    console.log(data)
    
  }
  return{similarList:data?.data, similarListLoading:isLoading, similarError:error}
}

export {useProfile, useSimilarUsers, useFollowingLists, useSimilarLists};