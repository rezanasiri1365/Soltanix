
import { products } from "./products";
import type { Product, ProductTag } from "./productTypes";

// تمام محصولات فعال
export const getActiveProducts = (): Product[] => {
  return products.filter(product => product.isActive);
};

// محصولات یک فروشگاه
export const getProductsByStore = (storeId: number): Product[] => {
  return products.filter(
    product =>
      product.isActive &&
      product.storeIds.includes(storeId)
  );
};

// محصولات بر اساس تگ
export const getProductsByTag = (
  tag: ProductTag,
  storeId?: number
): Product[] => {
  return products.filter(
    product =>
      product.isActive &&
      product.tags.includes(tag) &&
      (storeId === undefined ||
        product.storeIds.includes(storeId))
  );
};

// محصولات دارای تخفیف
export const getDiscountedProducts = (
  storeId?: number
): Product[] => {
  return getProductsByTag("تخفیف‌دار", storeId);
};

// محصولات پرفروش
export const getBestSellingProducts = (
  storeId?: number
): Product[] => {
  return getProductsByTag("پرفروش", storeId);
};

// محصولات جدید
export const getNewProducts = (
  storeId?: number
): Product[] => {
  return getProductsByTag("جدید", storeId);
};

// محصولات پیشنهادی
export const getSpecialProducts = (
  storeId?: number
): Product[] => {
  return getProductsByTag("پیشنهاد ویژه", storeId);
};

// محصولات اقتصادی
export const getEconomicProducts = (
  storeId?: number
): Product[] => {
  return getProductsByTag("اقتصادی", storeId);
};

// محصولات محبوب
export const getPopularProducts = (
  storeId?: number
): Product[] => {
  return getProductsByTag("محبوب", storeId);
};

// محصولات روزانه
export const getDailyProducts = (
  storeId?: number
): Product[] => {
  return getProductsByTag("روزانه", storeId);
};

// دریافت تعداد محصولات هر تگ
export const getTagCounts = (
  storeId?: number
): Record<ProductTag, number> => {
  const tags: ProductTag[] = [
    "پرفروش",
    "تخفیف‌دار",
    "جدید",
    "پیشنهاد ویژه",
    "اقتصادی",
    "محبوب",
    "روزانه"
  ];

  return tags.reduce((result, tag) => {
    result[tag] = getProductsByTag(tag, storeId).length;
    return result;
  }, {} as Record<ProductTag, number>);
};

// محاسبه قیمت نهایی
export const getFinalPrice = (product: Product): number => {
  return product.price;
};

// محاسبه درصد تخفیف از قیمت قبلی و فعلی
export const getDiscountPercent = (product: Product): number => {
  if (
    product.oldPrice === null ||
    product.oldPrice <= product.price
  ) {
    return 0;
  }

  return Math.round(
    (1 - product.price / product.oldPrice) * 100
  );
};
