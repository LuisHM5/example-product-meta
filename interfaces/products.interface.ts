export interface LocalProduct {
  barcode: string;
  category_name: string;
  unit: string;
  cost: string;
  cost_netto: string;
  fiscal: string;
  hidden: string;
  menu_category_id: string;
  workshop: string;
  nodiscount: string;
  photo: string;
  photo_origin: string;
  price: Record<string, string>;
  product_code: string;
  product_id: string;
  product_name: string;
  profit: Record<string, string>;
  sort_order: string;
  tax_id: string;
  product_tax_id: string;
  type: string;
  weight_flag: string;
  color: string;
  spots: Array<{
    spot_id: string;
    price: string;
    profit: string;
    profit_netto: string;
    visible: string;
  }>;
  ingredient_id: string;
  different_spots_prices: string;
  master_id: string;
  out: number;
}

export interface MetaProduct {
  retailer_id: string;
  name: string;
  description: string;
  url: string;
  image_url: string;
  brand: string;
  price: string;
  currency: string;
  availability: string;
  condition: string;
}
