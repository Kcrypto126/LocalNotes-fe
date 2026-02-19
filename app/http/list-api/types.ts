export interface Tag {
  id:number;
  business?: string;
  new_tags: string[];
  description: string;
  unverified_business?:string;
}

export interface TagDAO {
  name: string;
  id: string;
}

export interface UnverifiedBusiness {
  name: string;
  id: string;
}
export interface BusinessDAO {
  id: string;
  name: string;
  location?: string | null; // Optional
  status: string;
  business_type: string;
  contact_email: string;
  phone_number?: string; // Optional
  logo?: string | null; // Optional
  website?: string;
  created_at?: string | Date;
  updated_at?: string | Date;
}
export interface Item {
  id: string;
  business: BusinessDAO | null;
  tags: TagDAO[];
  description: string;
  account: string;
  unverified_business: UnverifiedBusiness | null;
}
export interface Location {
  city:string;
  region:string;
  country:string;
  latitude:number;
  longitude:number;
}
export interface Category {
  name: string;
  metadata: {
    list_count: number;
    updated_at: string; 
    pin_text: string;
  };
  id: string;
}

export interface CreateListDTO {
  name?: string;
  location?: Location;
  category?: string;
  items?: Tag[];
  notes?: string;
  privacy?: string;
  others_can_comment?: boolean;
  others_can_share?: boolean;
  shared_with?: string[];
  status:string;
}
export interface ListItemDAO {
  id:string;
  name: string;
  location: Location;
  category: string;
  items: Item[];
  notes: string;
  privacy: string;
  others_can_comment: boolean;
  others_can_share: boolean;
  shared_with: string[];
  published_at:string;
  saves:number;
  is_published:boolean;
  isPinned:boolean;
  created_at:string;
  likes:0;
  is_saved:boolean;
  is_liked:boolean;
  account:{
    id:string;
    name:string;
    profile_image:string | null;
  }
  personality_color:{
    [color:string]: number
  }
  status:string;
  account_is_followed:boolean;
}

export type ListDAO ={
  data: ListItemDAO[];
  message: string;
  pagination: {
    next: number | null;
    page: number;
    total: number;
  };
  success: boolean;
}

export interface serchDTO{
  query:string;
}
export interface listDTO{
  category:string;
}
export interface userListDTO{
  userId:string;
}

export interface listedDTO{
  status:string;
}
export type communityPickItem = {
  id: string;
  name: string;
  notes: string;
  share_count: number;
  shares_summary: string;
  primary_image: string;
  created_at: string;
};

// types.ts - Add these types to your existing types file

export interface Comment {
  id: string;
  list: string;
  parent: string | null;
  content: string;
  account: {
    id: string;
    name: string;
    profile_image: string | null;
  };
  replies_count: number;
  created_at: string;
  likes_count: number;
  is_liked?: boolean; // Optional field for client-side state
}
export interface CreateCommentDTO {
  content: string;
  parent?: string; 
}

export interface UpdateCommentDTO {
  content: string;
}

export interface CommentsPagination {
  page: number;
  parent?: string;
}