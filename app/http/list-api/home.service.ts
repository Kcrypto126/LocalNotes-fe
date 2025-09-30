import { AppHttpService } from "..";
import type { activitiesDTO, ActivitiesDAO } from "./type";

class HomeService extends AppHttpService{
    constructor() {
    super({
      baseURL: "/lists",
    });
    }
    async fetchActivities(dto:activitiesDTO){
      return await this.SendRequest<ActivitiesDAO>({
        method:"get",
        path:"/activity-feed",
        query:dto,
      })
    }
    async fetchLists(dto:any){
      return await this.SendRequest({
        method:"get",
        path:"/lists",
        query:dto,
      })
    }
}

export default new HomeService()