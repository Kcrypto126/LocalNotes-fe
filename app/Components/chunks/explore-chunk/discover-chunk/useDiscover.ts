import { useState, useEffect } from "react";
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import listService from "~/http/list-api/list.service";
import type { ActivitiesDAO } from "~/http/home-api/type";
import accountServices from "~/http/account-api/account.services";


const useCommunityPicks = () => {         
  const {data, isLoading, error} = useSWR(
    "listService.fetchCommunityPicks" + 1,
    SWRFetcher(()=>
    listService.fetchCommunityPicks())
  )
  if(data){
    console.log(data)
    
  }
  return { community:data?.data, isLoading, error, };
};

const useGetCreators = (account_type:string) => {         
  const {data, isLoading, error} = useSWR(
    " accountServices.fetchTopCreators" + 1,
    SWRFetcher(()=>
    accountServices.fetchTopCreators({account_type}))
  )
  if(data){
    console.log(data)
    
  }
  return { creators:data?.data, isLoading, error, };
};
export {useCommunityPicks, useGetCreators}