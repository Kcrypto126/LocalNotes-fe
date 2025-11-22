import { useState, useEffect } from "react";
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import listService from "~/http/list-api/list.service";
import type { ActivitiesDAO } from "~/http/home-api/type";


const useCommunityPicks = () => {         
  const {data, isLoading, error} = useSWR(
    "hlistService.fetchActivites" + 1,
    SWRFetcher(()=>
    listService.fetchCommunityPicks())
  )
  if(data){
    console.log(data)
    
  }
  return { community:data?.data, isLoading, error, };
};

const useGetCreators = () => {         
  const {data, isLoading, error} = useSWR(
    "listService.fetchActivites" + 1,
    SWRFetcher(()=>
    listService.fetchLists())
  )
  if(data){
    console.log(data)
    
  }
  return { creators:data?.data, isLoading, error, };
};
export {useCommunityPicks, useGetCreators}