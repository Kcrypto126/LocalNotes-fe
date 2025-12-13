import useSWR from "swr";
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import smartPickServices from "~/http/smart-pick-api/smart-pick.services";
import { useSmartPickStore } from "~/stores/smartPickStore";
import { type ConversationRequest } from "~/http/smart-pick-api/types";


const useGetPreviousConversations = ()=> {
   
    const {data:previousConversation, isLoading:previousConvoLoading, error:previousConvoError} = useSWR(
        "smartPickServices." +1,
        SWRFetcher(()=>
        smartPickServices.fetchConversations())
    )
    if(previousConversation){
        console.log(previousConversation)
    }

    return{previousConversation, previousConvoLoading, previousConvoError }
}


const useCreateConversation = () => {
  const store = useSmartPickStore();
  
  const createConversation = async (dto: ConversationRequest) => {
    store.setLoading(true);
    const {data, error} = await smartPickServices.makeConversations(dto);
    
    if(error){
      store.setError(error.message);
      store.setSuccess(false);
      store.setLoading(false)
    }
    
    if(data){
      store.setLoading(false);
      store.setSuccess(true);
      store.setCurrentConversation(data.data);
    }
    
    return { data, error };
  };
  
  return { createConversation };
};

const useGetDetailedConversation =(id:string) =>{
  const {data , isLoading, error }= useSWR(
    "smartPickServices.fetchDetailedConversations(id)" + 1,
        SWRFetcher(()=>
      smartPickServices.fetchDetailedConversations(id)
    )
  )
  console.log(data?.data)

  return{detailedConversation: data?.data, detailedLoading:isLoading, error}
}

export {useGetPreviousConversations, useCreateConversation, useGetDetailedConversation}