import { AppHttpService } from "..";
import type { CreateListDTO, serchDTO, ListItemDAO,listDTO, communityPickItem, Category, userListDTO, listedDTO } from "./types";

class ListService extends AppHttpService{
    constructor() {
    super({
      baseURL: "/lists",
    });
    }
    async fetchLists(dto:listedDTO){
      return await this.SendRequest<ListItemDAO[]>({
        method:"get",
        path:"/",
        query:dto
      
      })
    }
     async fetchUserLists(dto:userListDTO){
      return await this.SendRequest<ListItemDAO[]>({
        method:"get",
        path:`/accounts/${dto.userId}`,
        query:dto,
      
      })
    }
    async fethFollowingList(category?:string){
      return await this.SendRequest<ListItemDAO[]>({
        method:"get",
        path: "/following-lists",
        query: { category }
      })
    }
    async fethSimilarList(){
      return await this.SendRequest<Category[]>({
        method:"get",
        path: "/aggregated-categories"
      })
    }
    async pinLists(listId:string){
      return await this.SendRequest<ListItemDAO[]>({
        method:"post",
        path:`/${listId}/pin`,
      
      })
    }    
    async updateList(listId:string, dto:CreateListDTO){
      return await this.SendRequest<ListItemDAO[]>({
        method:"patch",
        path:`/${listId}`,
        body:dto
      })
    } 
    async retrieveList(listId:string){
      return await this.SendRequest<ListItemDAO>({
        method:"get",
        path:`/${listId}`,
      
      })
    }   
    async deleteList(listId:string){
      return await this.SendRequest<ListItemDAO[]>({
        method:"delete",
        path:`/${listId}`,
      
      })
    }
    async unpinLists(listId:string){
      return await this.SendRequest<ListItemDAO[]>({
        method:"delete",
        path:`/${listId}/pin`,
      })
    }
    async saveUnsaveList(listId:string){
      return await this.SendRequest({
        method:"post",
        path:`/${listId}/save`,
      })
    }
        async likeUnlikeList(listId:string){
      return await this.SendRequest({
        method:"post",
        path:`/${listId}/like`,
      })
    }
    async fetchTrendingLists(){
      return await this.SendRequest<ListItemDAO[]>({
        method:"get",
        path:"/trending-lists",
      })
    }
    async fetchTopLists(){
      return await this.SendRequest<ListItemDAO[]>({
        method:"get",
        path:"/top-creators-lists",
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