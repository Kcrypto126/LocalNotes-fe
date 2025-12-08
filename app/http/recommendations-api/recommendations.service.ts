import { AppHttpService } from "..";
import type { similarCreatorItem } from "./types";

class RecommendationService extends AppHttpService{
    constructor() {
    super({
      baseURL: "/recommendations",
    });
    }
async fetchSimilarUsers(userId:string){
       return await this.SendRequest<similarCreatorItem[]>({
        method:"get",
        path:`/users/${userId}/similar-users`,
       }) 
    }

    
}

export default new RecommendationService()