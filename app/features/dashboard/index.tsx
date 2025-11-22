import React, {useEffect} from 'react'
import { useNavigate } from 'react-router';
import type { Route } from "../../+types/root";
import homeService from "~/http/home-api/home.service";
import accountServices from '~/http/account-api/account.services';
import { useUserStore } from '~/stores/UserStore';
import { PATHS } from '~/router/path';
import NewUser from '~/Components/chunks/home-chunk/new-user-chunk/NewUser';
import { ReturningUser } from '~/Components/chunks/home-chunk/returning-user-chunk/ReturningUser';
 


export async function clientLoader(_args: Route.ClientLoaderArgs) {
  const dto = 1;
  const { data: businessesData } = await accountServices.fetchUser();
  if (businessesData) {
    console.log(businessesData.data);
  }
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, setUser } = useUserStore();

  useEffect(() => {
    async function loadUserBusinesses() {
      try {
        const { data: businessesData } = await accountServices.fetchUser();
        if (businessesData?.data) {
          setUser(businessesData.data ); // ✅ store it here
        }
      } catch (err) {
        console.error("Error fetching user businesses:", err);
      }
    }

    if (user) loadUserBusinesses();
  }, []);

  if (!user) {
    navigate(`${PATHS.SIGNIN.url}`);
    return null;
  }

  return (
    <div className="h-full px-[3%]">
      {user?.list_count ? <ReturningUser /> : <NewUser />}
    </div>
  );
}
