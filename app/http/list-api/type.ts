export type activitiesDTO ={
    page:number;
}

// ~/http/list-api/types.ts

export type ActivityItemDAO = {
  id: string;
  userId: string;
  userName: string;
  userInitial: string;
  avatarColor: string;
  action: string;
  listName: string;
  listUrl?: string;
  timestamp: string;
  timeAgo: string;
};
export interface serchDTO{
  search:string;
}

export type ActivitiesDAO = {
  data: ActivityItemDAO[];
  message: string;
  pagination: {
    next: number | null;
    page: number;
    total: number;
  };
  success: boolean;
};

export interface Tag {
  id:number;
  business: string;
  tags: string[];
  new_tags: string[];
  description: string;
}
export interface Location {
  city:string;
  region:string;
  country:string;
  latitude:number;
  longitude:number;
}
export interface CreateListDTO {
  name: string;
  location: Location;
  category: string;
  items: Tag[];
  notes: string;
  privacy: string;
  others_can_comment: boolean;
  others_can_share: boolean;
  shared_with: string[];
}
export interface ListItemDAO {
  id:string;
  name: string;
  location: Location;
  category: string;
  items: Tag[];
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
}
export interface categoriesItemDAO{
  name:string;
  id:string;
}
export type CategoriesDAO ={
  data: categoriesItemDAO[];
  message: string;
  pagination: {
    next: number | null;
    page: number;
    total: number;
  };
  success: boolean;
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
