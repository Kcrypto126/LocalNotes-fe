import { AppHttpService } from "..";
import type { activitiesDTO, ActivitiesDAO, CreateListDTO, serchDTO, ListItemDAO,  CategoriesDAO } from "./type";

class HomeService extends AppHttpService{
    constructor() {
    super({
      baseURL: "/lists",
    });
    }
    async fetchActivities(){
      return await this.SendRequest<ActivitiesDAO>({
        method:"get",
        path:"/activity-feed",
      })
    }
    async fetchCategories(){
      return await this.SendRequest<CategoriesDAO>({
        method:"get",
        path:"/categories",
      })
    }
    async fetchLists(){
      return await this.SendRequest<ListItemDAO[]>({
        method:"get",
        path:"/",
        // query:dto,
      })
    }
    async searchLists(dto:serchDTO){
      return await this.SendRequest({
        method:"get",
        path:"/search",
        query:dto,
      })
    }
    async createList(dto: CreateListDTO){
      return await this.SendRequest({
        method:"post",
        path:"/",
        body:dto,
      })
    }
    
}

export default new HomeService()