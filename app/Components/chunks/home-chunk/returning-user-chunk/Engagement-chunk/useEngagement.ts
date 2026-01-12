import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import accountServices from "~/http/account-api/account.services";
import listService from "~/http/list-api/list.service";

const useGetCreators = (account_type: string) => {
  const { data, isLoading, error } = useSWR(
    "accountServices.fetchTopCreators" + 1,
    SWRFetcher(() => accountServices.fetchTopCreators({ account_type }))
  );
  if (data) {
    console.log(data);
  }
  return { topCreators: data?.data, isLoading, error };
};

const useGetBusiness = (account_type: string) => {
  const { data, isLoading, error } = useSWR(
    " accountServices.fetchTopCreators" + 2,
    SWRFetcher(() => accountServices.fetchTopCreators({ account_type }))
  );
  if (data) {
    console.log(data);
  }
  return {
    topBusiness: data?.data,
    businessLoading: isLoading,
    businessError: error,
  };
};

const useTopList = () => {
  const {
    data: trendingLists,
    isLoading,
    error,
  } = useSWR(
    "listService.fetchTrendingLists" + 1,
    SWRFetcher(() => listService.fetchTopLists())
  );
  return {
    topLists: trendingLists?.data,
    topLoading: isLoading,
    topError: error,
  };
};

export { useGetCreators, useTopList, useGetBusiness };
