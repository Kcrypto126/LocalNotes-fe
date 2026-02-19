export type signUpDTO={
    name:string;
    email:string;
    password:string;
    website?:string;
    is_business_account: boolean;
}

export type signInDTO={
    email:string;
    password:string;
}

export type resetDTO={
  email:string;
  otp_code:string;
new_password:string;
}

export type resetDAO={
message:string;
success:boolean;
data:null;
}
export interface verifyDTO{
  email:string;
  otp_code:string;
}
export type signInDAO ={
    name:string;
    email:string;
    account_type:string;
    website?:string;
    followers_count:number;
    followed_count:number;
    total_likes:number;
    token:string;
    has_completed_walkthrough: boolean;
    profile_image_url:string;
}
