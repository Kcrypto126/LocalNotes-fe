import { AppHttpService } from "..";
import type { BusinessItemDAO, BusinessDAO, searchBusinessDTO } from "./types";

class BusinessService extends AppHttpService{
    constructor(){
        super({
            baseURL:"/businesses"
        })
    }
    async fetchBusiness(){
       return await this.SendRequest<BusinessItemDAO[]>({
        method:"get",
        path:"/"
       }) 
    }
    async searchBusiness(dto: searchBusinessDTO){
       return await this.SendRequest<BusinessItemDAO[]>({
        method:"get",
        path:"/",
        query:dto,
       }) 
    }
}

export default new BusinessService()