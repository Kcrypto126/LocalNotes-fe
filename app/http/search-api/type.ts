import { type ListItemDAO } from "../list-api/types"
export interface searchDAO{
    business:[{
    id: string;
  name: string;
  location: {
    city: string;
    region: string;
    country: string;
    latitude: number;
    longitude: number;
  };
  status: string;
  business_type: string;
  contact_email: string;
  phone_number: string;
  logo: string;
    }],
    lists: ListItemDAO[],
    people:[{
        name:string;
        id:string;
        profile_image_url:string;
    }]
}

export type SearchTypeEnum = "individual_lists" | "people_i_follow" | "trending_now";

export interface SearchFilters {
  location?: {
    name: string;
    coordinates: [number, number];
  };
  searchType: SearchTypeEnum;
  categoryId?: string;
}