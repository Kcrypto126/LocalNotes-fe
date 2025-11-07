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

