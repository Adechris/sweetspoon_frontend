export interface MenuItem {
  id: string | number;
  name: string;
  description: string;
  price: number;
  category: string;
  category_id?: number;
  category_name?: string;
  image: string;
  image_url?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}
