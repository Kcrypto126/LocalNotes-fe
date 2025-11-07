import { AppHttpService } from "..";
import type { profileItemDAO } from "./types";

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
}

export default new AccountService()