export interface Category {
  _id: string;
  name: string;
  logo?: {
    secure_url: string;
    public_id: string;
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface CategoriesParams {
  page?: number;
  limit?: number;
}
