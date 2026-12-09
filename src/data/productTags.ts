
import type { ProductTag } from "./productTypes";

export interface ProductTagItem {
  label: string;
  value: ProductTag;
  isActive: boolean;
  order: number;
}

// لیست اصلی برچسب‌های محصولات
export const productTags: ProductTagItem[] = [
  {
    label: "پرفروش",
    value: "پرفروش",
    isActive: true,
    order: 1
  },
  {
    label: "تخفیف‌دار",
    value: "تخفیف‌دار",
    isActive: true,
    order: 2
  },
  {
    label: "جدید",
    value: "جدید",
    isActive: true,
    order: 3
  },
  {
    label: "پیشنهاد ویژه",
    value: "پیشنهاد ویژه",
    isActive: true,
    order: 4
  },
  {
    label: "اقتصادی",
    value: "اقتصادی",
    isActive: true,
    order: 5
  },
  {
    label: "محبوب",
    value: "محبوب",
    isActive: false,
    order: 6
  },
  {
    label: "روزانه",
    value: "روزانه",
    isActive: true,
    order: 7
  }
];

// تگ‌های قابل نمایش در صفحه اصلی
export const productTagFilters = [
  {
    label: "همه محصولات",
    value: null,
    isActive: true,
    order: 0
  },
  ...productTags.filter(tag => tag.isActive)
]
.sort((a, b) => a.order - b.order);
