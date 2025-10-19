import React from 'react'
import { useNavigate } from 'react-router';
import type { Route } from "../../+types/root";
import homeService from "~/http/list-api/home.service";
import { useUserStore } from '~/stores/UserStore';
import { PATHS } from '~/router/path';
import NewUser from '~/Components/chunks/home-chunk/new-user-chunk/NewUser';

export async function clientLoader(_args: Route.ClientLoaderArgs) {
  const dto = 1;
  const { data: businessesData } = await homeService.fetchLists(dto);
  if (businessesData) {
    console.log(businessesData);
  }
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useUserStore();

  if (!user) {
    navigate(`${PATHS.SIGNIN.url}`);
    return null;
  }

  return (
    <div className="h-full px-[3%]">
      <NewUser />
    </div>
  );
}
