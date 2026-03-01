import recommendationsService from "~/http/recommendations-api/recommendations.service";
import useSWR from "swr";
import { SWRFetcher } from "~/utils/helpers/http-helpers";


export const useSimilarScores = (userId: string) => {
  const { data, error } = useSWR(["recommendationsService", "fetchSimilarScores", userId], SWRFetcher(() => recommendationsService.fetchSimilarScores(userId)));
  return {
    similarScores: data?.data,
    isLoading: !error && !data,
    isError: error,
  };
};
