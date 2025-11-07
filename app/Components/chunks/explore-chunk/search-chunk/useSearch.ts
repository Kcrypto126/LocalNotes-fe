import { useState } from "react";
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import homeService from "~/http/home-api/home.service";
import type { serchDTO } from "~/http/list-api/types";
import listService from "~/http/list-api/list.service";

interface UseSearchParams {
  searchQuery?: string;
  searchBy?: string;
  // Add other filter params as needed
  category?: string;
  location?: string;
  engagement?: string;
  listType?: string;
  time?: string;
  users?: string;
  vibe?: string;
}

const useSearch = (params?: UseSearchParams) => {
  const [hasSearched, setHasSearched] = useState(false);
  const [searchParams, setSearchParams] = useState<any>({});

  const shouldFetch = hasSearched && searchParams;

  const { data:searchedList, error, isLoading, mutate } = useSWR(
    shouldFetch ? ["listService.searchLists", searchParams] : null,
    SWRFetcher(() => listService.searchLists(searchParams)),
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
      category: filters?.category || params?.category,
      location: filters?.location || params?.location,
      ...filters,
    };

    setSearchParams(searchDTO);
    setHasSearched(true);
  };


  const clearSearch = () => {
    setHasSearched(false);
    setSearchParams({});
  };


  const updateFilters = (filters: Partial<serchDTO>) => {
    setSearchParams((prev: any) => ({ ...prev, ...filters }));
  };

  return {
    searchedList: searchedList?.data,
    error: error,
    isLoading,
    hasSearched,
    search,
    clearSearch,
    updateFilters,
    refetch: mutate,
  };
};

export default useSearch;