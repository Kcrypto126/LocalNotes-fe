export interface profileItemDAO {
  name: string;
  email: string;
  account_type: string;
  website?: string;
  followers_count: number;
  followed_count: number;
  total_likes: number;
  bio?: string;
  list_count?: string;
}

export type profileDAO = {
  success: boolean;
  message: string;
  data: profileItemDAO;
};

export type personalityDAO = {
  success: boolean;
  message: string;
  data: UserProfileData;
};

interface ColorBreakdown {
  [color: string]: number; // Dynamic keys for hex colors with percentage values
}

interface TraitSide {
  label: string;
  color: string;
  slug: string;
}

interface Trait {
  id: string;
  left_side: TraitSide;
  right_side: TraitSide;
}

interface TraitScore {
  trait: Trait;
  left_value: number;
  right_value: number;
}

export interface UserProfileData {
  color_breakdown: ColorBreakdown;
  trait_scores: TraitScore[];
}

export interface topCreatorItem {
  id: string;
  name: string;
  profile_image: string;
  account_type: string;
  followers_count: number;
  is_followed: boolean;
}

export interface topCreatorDAO{
  sucess:boolean;
  message:string;
  data:topCreatorItem[]
}
