import type { listedDTO, userListDTO } from './../../../http/list-api/types';
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import listService from "~/http/list-api/list.service";
import recommendationsService from "~/http/recommendations-api/recommendations.service";
import homeService from '~/http/home-api/home.service';
import type { categoriesItemDAO } from '~/http/home-api/type';
import accountServices from '~/http/account-api/account.services';

interface UseProfileParams {
  category?: string;
  dto: listedDTO;
  enabled?: boolean; 
}

const useProfile = ({ category = "my-lists", dto, enabled = true }: UseProfileParams) => {
  const isDraftsOrMyLists = category === "my-lists" || category === "draft";
  
  const key = enabled 
    ? (isDraftsOrMyLists 
        ? ['listService', 'fetchLists', dto] 
        : ['listService', 'otherLists', category])
    : null; 

  const fetchFunction = isDraftsOrMyLists
    ? () => listService.fetchLists(dto)
    : () => listService.fetchOtherLists({ category });

  const { data: list, isLoading, error } = useSWR(
    key,
    key ? SWRFetcher(fetchFunction) : null
  );

  if (list) {
    
    
  }

  return { 
    list: list?.data, 
    isLoading, 
    error 
  };
};

const useSimilarUsers = (userId: string) => {
  // Fixed: Use userId in key for proper cache management
  const { data, isLoading, error } = useSWR(
    userId ? ['recommendationsService', 'fetchSimilarUsers', userId] : null,
    userId ? SWRFetcher(() => recommendationsService.fetchSimilarUsers(userId)) : null
  );
  
  if (data) {
    
  }
  
  return { 
    similarUsers: data?.data, 
    isLoading, 
    error 
  };
};

const useFollowingLists = (id:string) => {

  const { data, isLoading, error } = useSWR(
    ['listService', 'fetchFollowingList', id],
    () => {
      
      return listService.fethFollowingList(id);
    },
    {
      onSuccess: (data) => console.log("Fetch successful, data:", data),
      onError: (err) => console.log("Fetch error:", err),
    }
  );
  
  return { 
    followingList: data?.data?.data, 
    followingListLoading: isLoading, 
    followingError: error 
  };
};

const useSimilarLists = () => {
  const { data, isLoading, error } = useSWR(
    ['listService', 'fetchSimilarList'],
    SWRFetcher(() => listService.fethSimilarList())
  );
  
  if (data) {
    
  }
  
  return { 
    similarList: data?.data, 
    similarListLoading: isLoading, 
    similarError: error 
  };
};

  const fetchCategories =()=>{
    const {
      data: categories,
      isLoading:categoriesLoading,
      error:categoriesError,
      
    } = useSWR(
      "homeService.fetchCategories" + 1,
      SWRFetcher(() => homeService.fetchCategories())
    );

    return {categories}
  }



export { useProfile, useSimilarUsers, useFollowingLists, useSimilarLists, fetchCategories };