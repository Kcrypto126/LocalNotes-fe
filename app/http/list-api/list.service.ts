import { AppHttpService } from "..";
import type { CreateListDTO, serchDTO, ListItemDAO,listDTO, communityPickItem, Category, userListDTO, listedDTO, Comment, } from "./types";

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
     async shareList(listId:string, medium:string | null){
      return await this.SendRequest({
        method:"post",
        path:`/${listId}/share`,
        body: { medium }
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
async fetchListComments(listId: string, params?: { page?: number; parent?: string }) {
  return await this.SendRequest<Comment[]>({
    method: "get",
    path: `/${listId}/comments`,
    query: params,  
  });
}
    async createListComment(listId:string, dto:{content:string}, parent?: string){
      return await this.SendRequest<Comment>({
        method:"post",
        path:`/${listId}/comments`,
        body:dto,
        query: parent ? { parent } : undefined,
      })
    }
     async likeUnlikeComment(commentId:string){
      return await this.SendRequest({
        method:"post",
        path:`/comments/${commentId}/like`,
      })
    }
    async searchLists(dto:serchDTO){
      return await this.SendRequest<ListItemDAO[]>({
        method:"get",
        path:"/unified-search",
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