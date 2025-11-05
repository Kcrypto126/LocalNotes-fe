import { useState } from "react";
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import homeService from "~/http/list-api/home.service";
import type { serchDTO } from "~/http/list-api/type";

interface UseExploreParams {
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

const useExplore = (params?: UseExploreParams) => {
  const [hasSearched, setHasSearched] = useState(false);
  const [searchParams, setSearchParams] = useState<any>({});

  const shouldFetch = hasSearched && searchParams;

  const { data, error, isLoading, mutate } = useSWR(
    shouldFetch ? ["homeService.searchList", searchParams] : null,
    SWRFetcher(() => homeService.searchLists(searchParams)),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    }
  );

  const search = (query: string, filters?: Omit<UseExploreParams, 'searchQuery'>) => {
    if (!query.trim()) return;

    const searchDTO: any = {
      search: query,
      search_by: filters?.searchBy || params?.searchBy,
      category: filters?.category || params?.category,
      location: filters?.location || params?.location,
      ...filters,
    };

    setSearchParams(searchDTO);
    setHasSearched(true);
  };

  // Function to clear search
  const clearSearch = () => {
    setHasSearched(false);
    setSearchParams({});
  };

  // Function to update filters without changing query
  const updateFilters = (filters: Partial<serchDTO>) => {
    setSearchParams((prev: any) => ({ ...prev, ...filters }));
  };

  return {
    data: data?.data || null,
    error: error,
    isLoading,
    hasSearched,
    search,
    clearSearch,
    updateFilters,
    refetch: mutate,
  };
};

export default useExplore;