import { useState, useEffect } from "react";
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import homeService from "~/http/home-api/home.service";
import type { ActivitiesDAO } from "~/http/home-api/type";


const useActivityFeed = () => {         
  const {data, isLoading, error} = useSWR(
    "homeService.fetchActivites" + 1,
    SWRFetcher(()=>
    homeService.fetchActivities())
  )
  if(data){
    console.log(data?.data)
  }
  return { activities:data?.data, isLoading, error, };
};
export default useActivityFeed