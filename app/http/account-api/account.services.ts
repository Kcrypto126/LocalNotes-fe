import { AppHttpService } from "..";
import type { profileItemDAO, UserProfileData, topCreatorDAO, topCreatorItem } from "./types";

class AccountService extends AppHttpService{
    constructor(){
        super({
            baseURL:"/accounts"
        })
    }
    async fetchUser(){
       return await this.SendRequest<profileItemDAO>({
        method:"get",
        path:"/profile"
       }) 
    }
    async fetchOtherUser(userId: string){
       return await this.SendRequest<profileItemDAO>({
        method:"get",
        path:`/${userId}/profile`
       }) 
    }
    async creatPersonalityProfile(dto:any){
       return await this.SendRequest<UserProfileData>({
        method:"post",
        path:`/personality-profile`,
        body:dto,
       }) 
    }
    async fetchTopCreators(dto:{account_type:string}){
       return await this.SendRequest<topCreatorItem[]>({
        method:"get",
        path:`/top-creators`,
        query:dto,
       }) 
    }
}

export default new AccountService()