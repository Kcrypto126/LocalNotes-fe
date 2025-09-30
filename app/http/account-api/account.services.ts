import { AppHttpService } from "..";
import type { profileDAO } from "./types";

class AccountService extends AppHttpService{
    constructor(){
        super({
            baseURL:"/accounts"
        })
    }
    async fetchUsers(){
       return await this.SendRequest<profileDAO>({
        method:"get",
        path:"/profile"
       }) 
    }
}

export default new AccountService()