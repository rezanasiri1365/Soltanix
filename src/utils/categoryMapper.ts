
import type { NavigationItem } from "../data/navigation";

// نام‌های دسته‌بندی محصولات که با عنوان منو یکسان نیستند
const categoryAliases: Record<string, string[]> = {
  // فروشگاه سلطانی
  "1:food": ["ماکارونی", "قند و شکر"],
  "1:oil": ["روغن"],
  "1:canned-food": ["کنسرو"],
};

function normalizeCategory(value: string): string {
  return value
    .replace(/\u200c/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLocaleLowerCase("fa-IR");
}

// پیدا کردن دسته یا زیر‌دسته بر اساس slug
function findCategory(
  categories: NavigationItem[],
  slug: string
): NavigationItem | undefined {
  for (const category of categories) {
    if (category.slug === slug) {
      return category;
    }

    if (category.children?.length) {
      const found = findCategory(category.children, slug);

      if (found) {
        return found;
      }
    }
  }

  return undefined;
}

// جمع‌آوری عنوان دسته و تمام زیر‌دسته‌ها
function collectCategoryTitles(
  category: NavigationItem
): string[] {
  const titles = [category.title];

  for (const child of category.children ?? []) {
    titles.push(...collectCategoryTitles(child));
  }

  return titles;
}

export function getProductCategoryNames(
  storeId: number,
  categories: NavigationItem[],
  categorySlug: string
): string[] | null {
  const selectedCategory = findCategory(categories, categorySlug);

  if (!selectedCategory) {
    return null;
  }

  const names = new Set<string>();

  // عنوان دسته انتخاب‌شده و زیر‌دسته‌های آن
  for (const title of collectCategoryTitles(selectedCategory)) {
    names.add(normalizeCategory(title));
  }

  // افزودن نام‌های جایگزین تعریف‌شده برای داده‌های محصولات
  const aliases = categoryAliases[`${storeId}:${categorySlug}`] ?? [];

  for (const alias of aliases) {
    names.add(normalizeCategory(alias));
  }

  return Array.from(names);
}

export function isProductInCategory(
  productCategory: string,
  categoryNames: string[]
): boolean {
  const normalizedProductCategory = normalizeCategory(productCategory);

  return categoryNames.includes(normalizedProductCategory);
}
