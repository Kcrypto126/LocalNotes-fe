export type activitiesDTO ={
    page:number;
}

// ~/http/list-api/types.ts

export type ActivityItemDAO = {
  id: string;
  account: {
    id: string;
    name: string;
    profile_image: string | null;
  };
  entity: string;
  action: string;
  data: {
    id: string;
    name: string;
  };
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

