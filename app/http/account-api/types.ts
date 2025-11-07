export interface profileItemDAO {
    name:string;
    email:string;
    account_type:string;
    website?:string;
    followers_count:number;
    followed_count: number;
    total_likes:number;
    bio?:string;
    list_count?:string;
}

export type profileDAO ={
    success:boolean;
    message:string;
    data:profileItemDAO
}