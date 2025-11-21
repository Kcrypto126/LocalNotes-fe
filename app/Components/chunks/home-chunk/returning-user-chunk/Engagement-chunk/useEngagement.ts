import { SWRFetcher } from "~/utils/helpers/http-helpers";
import useSWR from "swr";
import accountServices from "~/http/account-api/account.services";

export default function useEngagement(dto: { account_type: string } | undefined) {
    const { data, isLoading, error } = useSWR(
        dto ? `fetchTopCreators-${dto.account_type}` : null,
        dto ? () => accountServices.fetchTopCreators(dto) : null
    );
    
    console.log('Hook - DTO:', dto);
    console.log('Hook - Data:', data);
    console.log('Hook - Loading:', isLoading);
    
    return {
        topCreators: data?.data?.data, 
        isLoading, 
        error 
    };
}