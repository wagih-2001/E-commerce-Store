export interface Brand {
  _id: string;
  name: string;
  logo?: {
    secure_url: string;
    public_id: string;
  };
  categories?: Array<
    | string
    | {
        _id: string;
        name: string;
      }
  >;
  createdAt?: string;
  updatedAt?: string;
}

export interface BrandsParams {
  page?: number;
  limit?: number;
}
