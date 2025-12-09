import { useState } from "react";
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import { type searchBusinessDTO } from "~/http/business-api/types";
import businessService from "~/http/business-api/business.service";

interface UseSearchParams {
  searchQuery?: string;
  searchBy?: string;
}

const useBusiness = (params?: UseSearchParams) => {
  const [hasSearched, setHasSearched] = useState(false);
  const [searchParams, setSearchParams] = useState<any>({});

  const shouldFetch = hasSearched && searchParams;

  const { data:searchedBusiness, error, isLoading, mutate } = useSWR(
    shouldFetch ? ["listService.searchBusiness", searchParams] : null,
    SWRFetcher(() => businessService.searchBusiness(searchParams)),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    }
  );

  const search = (query: string, filters?: Omit<UseSearchParams, 'searchQuery'>) => {
    if (!query.trim()) return;

    const searchDTO: any = {
      query: query,
      search_by: filters?.searchBy || params?.searchBy,
      ...filters,
    };

    setSearchParams(searchDTO);
    setHasSearched(true);
  };

  console.log(searchedBusiness)
  const clearSearch = () => {
    setHasSearched(false);
    setSearchParams({});
  };


  const updateFilters = (filters: Partial<searchBusinessDTO>) => {
    setSearchParams((prev: any) => ({ ...prev, ...filters }));
  };

  return {
    searchedBusiness: searchedBusiness?.data,
    error: error,
    isLoading,
    hasSearched,
    search,
    clearSearch,
    updateFilters,
    refetch: mutate,
  };
};

export default useBusiness;