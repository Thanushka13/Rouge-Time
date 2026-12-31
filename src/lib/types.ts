export interface Watch {
  id: string;
  name: string;
  brand_line: string;
  description: string;
  price: number;
  compare_at_price: number | null;
  movement: string;
  case_material: string;
  case_size_mm: number;
  water_resistance: string;
  strap: string;
  category: string;
  badge: string | null;
  rating: number;
  review_count: number;
  image_url: string;
  gallery_urls: string[];
  featured: boolean;
  is_active: boolean;
  sort_order: number;
}

export interface CartItem {
  watch: Watch;
  quantity: number;
}
