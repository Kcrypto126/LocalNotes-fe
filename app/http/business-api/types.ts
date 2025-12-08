
export type BusinessItemDAO = {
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
};

export type BusinessDAO= {
    data:BusinessItemDAO[]
    message: string;
    pagination: {
        next: number | null;
        page: number;
        total: number;
    };
    success: boolean;
}

export interface searchBusinessDTO{
  query:string;
}