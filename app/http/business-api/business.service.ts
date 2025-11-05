import { AppHttpService } from "..";
import type { BusinessItemDAO, BusinessDAO } from "./types";

class BusinessService extends AppHttpService{
    constructor(){
        super({
            baseURL:"/businesses"
        })
    }
    async fetchBusiness(){
       return await this.SendRequest<BusinessDAO>({
        method:"get",
        path:"/"
       }) 
    }
}

export default new BusinessService()