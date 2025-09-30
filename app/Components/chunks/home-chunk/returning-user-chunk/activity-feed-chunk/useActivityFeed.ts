import { useState, useEffect } from "react";
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import homeService from "~/http/list-api/home.service";
import type { ActivitiesDAO } from "~/http/list-api/type";


interface ActivityItem {
  id: string;
  userId: string;
  userName: string;
  userInitial: string;
  avatarColor: string;
  action: string;
  listName: string;
  listUrl?: string;
  timestamp: string;
  timeAgo: string;
}

interface UseActivityFeedResult {
  activities: ActivityItem[];
  loading: boolean;
  error: string | null;
//   refetch: () => void;
}

const useActivityFeed = () => {
  // Static data for initial implementation
  const staticData: ActivityItem[] = [
    {
      id: '1',
      userId: 'gerda-1',
      userName: 'Gerda',
      userInitial: 'G',
      avatarColor: '#F97316', // orange-500
      action: 'updated',
      listName: 'Best Cinema List',
      listUrl: '/list/best-cinema',
      timestamp: '2025-01-15T10:59:00Z',
      timeAgo: '1 minute ago'
    },
    {
      id: '2',
      userId: 'faith-1',
      userName: 'Faith',
      userInitial: 'F',
      avatarColor: '#10B981', // emerald-500
      action: 'updated',
      listName: 'Best Tourist List',
      listUrl: '/list/best-tourist',
      timestamp: '2025-01-15T10:58:00Z',
      timeAgo: '2 minute ago'
    },
    {
      id: '3',
      userId: 'gerda-2',
      userName: 'Gerda',
      userInitial: 'G',
      avatarColor: '#8B5CF6', // violet-500
      action: 'updated',
      listName: 'Best Cinema List',
      listUrl: '/list/best-cinema',
      timestamp: '2025-01-15T10:59:00Z',
      timeAgo: '1 minute ago'
    },
    {
      id: '4',
      userId: 'claris-1',
      userName: 'Claris',
      userInitial: 'C',
      avatarColor: '#3B82F6', // blue-500
      action: 'updated',
      listName: 'Best Tourist List',
      listUrl: '/list/best-tourist',
      timestamp: '2025-01-15T10:58:00Z',
      timeAgo: '2 minute ago'
    },
    {
      id: '5',
      userId: 'faith-2',
      userName: 'Faith',
      userInitial: 'F',
      avatarColor: '#10B981', // emerald-500
      action: 'updated',
      listName: 'Best Tourist List',
      listUrl: '/list/best-tourist',
      timestamp: '2025-01-15T10:58:00Z',
      timeAgo: '2 minute ago'
    },
    {
      id: '6',
      userId: 'gerda-3',
      userName: 'Gerda',
      userInitial: 'G',
      avatarColor: '#F97316', // orange-500
      action: 'updated',
      listName: 'Best Cinema List',
      listUrl: '/list/best-cinema',
      timestamp: '2025-01-15T10:59:00Z',
      timeAgo: '1 minute ago'
    },
    {
      id: '7',
      userId: 'faith-3',
      userName: 'Faith',
      userInitial: 'F',
      avatarColor: '#10B981', // emerald-500
      action: 'updated',
      listName: 'Best Tourist List',
      listUrl: '/list/best-tourist',
      timestamp: '2025-01-15T10:58:00Z',
      timeAgo: '2 minute ago'
    }
  ];
         
  // const fetchActivities = async (dto:any) => {
  //   setLoading(true);
  //   const {data, error} = await homeService.fetchActivities(dto)
  //   const activities
  //   if (error) {
  //   //   setSuccess(false);
  //     setLoading(false);
  //     return { error };
  //   }

  //   if (data){
  //       setActivities(data?.data)
  //       console.log(data)
  //   }
  //   // setSuccess(true);
  //   setLoading(false);
  // };
  const {data, isLoading, error} = useSWR(
    "homeService.fetchActivites" + 1,
    SWRFetcher(()=>
    homeService.fetchActivities({page:1}))
  )

//   useEffect(() => {
//     fetchActivities();
//   }, [endpoint]);

//   const refetch = () => {
//     fetchActivities();
//   };
  if(data){
    console.log(data)
    
  }
  return { activities:data?.data, isLoading, error, };
};
export default useActivityFeed