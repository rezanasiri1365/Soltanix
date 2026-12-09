
export type ProductTag =
  | "پرفروش"
  | "تخفیف‌دار"
  | "جدید"
  | "پیشنهاد ویژه"
  | "اقتصادی"
  | "محبوب"
  | "روزانه";

export interface Product {
  id: number;
  name: string;
  slug: string;
  category: string;
  brand: string;
  size: string;
  price: number;
  oldPrice: number | null;
  discountPercent: number;
  description: string;
  image: string;
  storeIds: number[];
  tags: ProductTag[];
  rating: number;
  stock: number;
  isActive: boolean;
}
