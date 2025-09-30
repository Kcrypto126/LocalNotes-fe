import React from 'react'
import { ActivityFeed } from '~/Components/chunks/home-chunk/returning-user-chunk/activity-feed-chunk/ActivityFeedChunk'
import type { Route } from "../../+types/root";
import { Outlet, redirect, replace } from "react-router";
import homeService from "~/http/list-api/home.service";
import { ReturningUser } from '~/Components/chunks/home-chunk/returning-user-chunk/ReturningUser';
import NewUser from '~/Components/chunks/home-chunk/new-user-chunk/NewUser';
import { useUserStore } from '~/stores/UserStore';
import { useNavigate } from 'react-router';
import { PATHS } from '~/router/path';



export async function clientLoader(_args: Route.ClientLoaderArgs) {

  const dto = 1;
  const { data: businessesData } = await homeService.fetchLists(dto);

  // if (businessesData && businessesData?.data.businesses.length > 0) {
  //   const businessToRedirect = businessesData.data.businesses[0];
  //   return redirect(
  //     AppRoutePaths.Business(
  //       businessToRedirect.slug.toLowerCase()
  //     ).Subscriptions("noop").Index
  //   );
  // }
  if (businessesData){
    console.log(businessesData)
  }

  // return redirect(AppRoutePaths.Onboarding);
}

export function HydrateFallback() {
  return <div>Loading...</div>;
}


export default function Dashboard (){
  const navigate = useNavigate()
    const {user} = useUserStore();
  if (!user) {
    navigate(`${PATHS.SIGNIN.url}`)
    return
  }

  return (
    <div className="h-full px-[3%]">
      {user.has_completed_walkthrough === false ? (
        <NewUser />
      ) : (
        <ReturningUser />
      )}
    </div>
  );
}