import { useState } from "react";
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import homeService from "~/http/home-api/home.service";
import type { serchDTO } from "~/http/list-api/types";
import listService from "~/http/list-api/list.service";
import searchService from "~/http/search-api/search.service";
interface UseSearchParams {
  searchQuery?: string;
  searchBy?: string;
  category?: string;
  location?: string;
  listType?: string;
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
      type: filters?.listType || params?.listType,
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



interface SearchParams {
  query: string;
  categoryId?: string;
  type: "individual_lists" | "people_i_follow" | "trending_now";
  longitude?: number;
  latitude?: number;
}

interface UseUnifiedSearchReturn {
  results: {};
  isLoading: boolean;
  error: string | null;
  hasSearched: boolean;
  search: (params: SearchParams) => Promise<void>;
  clearSearch: () => void;
}

const useUnifiedSearch = (): UseUnifiedSearchReturn => {
  const [results, setResults] = useState<{}>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const search = async (params: SearchParams) => {
    setIsLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const response = await searchService.unifiedSearch(
        params.query,
        params.categoryId || "",
        params.type,
        params.longitude,
        params.latitude
      );

      if (response.data) {
        setResults(response.data.data || {});
      } else {
        setResults([]);
      }
    } catch (err: any) {
      console.error("Search error:", err);
      setError(err?.response?.data?.message || "An error occurred while searching");
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearSearch = () => {
    setResults([]);
    setError(null);
    setHasSearched(false);
  };

  return {
    results,
    isLoading,
    error,
    hasSearched,
    search,
    clearSearch,
  };
};

export default useUnifiedSearch;

export {useSearch, useUnifiedSearch};