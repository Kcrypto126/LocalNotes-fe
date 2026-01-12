import type { userListDTO } from './../../../http/list-api/types';
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import listService from "~/http/list-api/list.service";
import recommendationsService from "~/http/recommendations-api/recommendations.service";

interface UseProfileParams {
  category?: string;
  dto: userListDTO;
  enabled?: boolean; // Add enabled flag for conditional fetching
}

const useProfile = ({ category = "my-lists", dto, enabled = true }: UseProfileParams) => {
  const isDraftsOrMyLists = category === "my-lists" || category === "draft";
  
  // Fixed: Properly serialize dto object for key
  const key = enabled 
    ? (isDraftsOrMyLists 
        ? ['listService', 'fetchUserLists', dto.userId, dto.status] 
        : ['listService', 'otherLists', category])
    : null; // Disable fetching when enabled is false

  const fetchFunction = isDraftsOrMyLists
    ? () => listService.fetchUserLists(dto)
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

const useFollowingLists = () => {
  // Fixed: Remove unnecessary " + 1" from key
  const { data, isLoading, error } = useSWR(
    ['listService', 'fetchFollowingList'],
    SWRFetcher(() => listService.fethFollowingList())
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

export { useProfile, useSimilarUsers, useFollowingLists, useSimilarLists };