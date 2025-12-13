import { AppHttpService } from "..";
import type { PreviousConversation, ConversationRequest, DetailedConversation } from "./types";

class SmartPickService extends AppHttpService{
    constructor() {
    super({
      baseURL: "/smart-pick",
    });
    }
async fetchConversations(){
       return await this.SendRequest<PreviousConversation[]>({
        method:"get",
        path:`/`,
       }) 
    }
    async makeConversations(dto:ConversationRequest){
       return await this.SendRequest<DetailedConversation>({
        method:"post",
        path:`/`,
        body:dto
       }) 
    }
    async fetchDetailedConversations(sessionId: string){
       return await this.SendRequest<DetailedConversation>({
        method:"get",
        path:`/sessions/${sessionId}`,
       }) 
    }
    
}

export default new SmartPickService()