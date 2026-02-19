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
    console.log("List data:", list.data);
    console.log("Full list:", list);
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
    console.log(data);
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
    SWRFetcher(() => listService.fethFollowingList(id))
  );
  
  return { 
    followingList: data?.data, 
    followingListLoading: isLoading, 
    followingError: error 
  };
};

const useSimilarLists = () => {
  // Fixed: Remove unnecessary " + 1" from key
  const { data, isLoading, error } = useSWR(
    ['listService', 'fetchSimilarList'],
    SWRFetcher(() => listService.fethSimilarList())
  );
  
  if (data) {
    console.log(data);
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