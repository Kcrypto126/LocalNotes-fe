import { AppHttpService } from "..";
import type { CreateListDTO, serchDTO, ListItemDAO,listDTO, communityPickItem } from "./types";

class ListService extends AppHttpService{
    constructor() {
    super({
      baseURL: "/lists",
    });
    }
    async fetchLists(){
      return await this.SendRequest<ListItemDAO[]>({
        method:"get",
        path:"/",
      
      })
    }
     async fetchUserLists(userId:string){
      return await this.SendRequest<ListItemDAO[]>({
        method:"get",
        path:`/accounts/${userId}`,
      
      })
    }
    async pinLists(listId:string){
      return await this.SendRequest<ListItemDAO[]>({
        method:"post",
        path:`/${listId}/pin`,
      
      })
    }
    async unpinLists(listId:string){
      return await this.SendRequest<ListItemDAO[]>({
        method:"delete",
        path:`/${listId}/pin`,
      })
    }
    async fetchTrendingLists(){
      return await this.SendRequest<ListItemDAO[]>({
        method:"get",
        path:"/trending-lists",
      })
    }
    async fetchCommunityPicks(){
      return await this.SendRequest<communityPickItem[]>({
        method:"get",
        path:"/community-pick",
      })
    }
    async fetchOtherLists(dto:listDTO){
      return await this.SendRequest<ListItemDAO[]>({
        method:"get",
        path:"/other-lists",
        query:dto,
      })
    }
    async searchLists(dto:serchDTO){
      return await this.SendRequest<ListItemDAO[]>({
        method:"get",
        path:"/search",
        query:dto,
      })
    }
    async createList(dto: CreateListDTO){
      return await this.SendRequest<ListItemDAO>({
        method:"post",
        path:"/",
        body:dto,
      })
    }

    
}

export default new ListService()