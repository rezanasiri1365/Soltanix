
import { stores } from "./stores";

// ساختار هر آیتم منو
export interface NavigationItem {
  id: number;
  title: string;
  slug: string;
  children?: NavigationItem[];
}

// ساختار منوی هر فروشگاه
export interface StoreNavigation {
  storeId: number;
  storeSlug: string;
  categories: NavigationItem[];
}

// منوهای اختصاصی فروشگاه‌ها
export const navigation: StoreNavigation[] = [
  // 1. سوپرمارکت سلطانی
  {
    storeId: 1,
    storeSlug: "soltani",
    categories: [
      {
        id: 101,
        title: "مواد غذایی",
        slug: "food",
        children: [
          { id: 1011, title: "برنج و غلات", slug: "rice-grains" },
          { id: 1012, title: "روغن و چربی", slug: "oil" },
          { id: 1013, title: "حبوبات", slug: "legumes" },
          { id: 1014, title: "کنسرو و غذای آماده", slug: "canned-food" }
        ]
      },
      {
        id: 102,
        title: "لبنیات",
        slug: "dairy",
        children: [
          { id: 1021, title: "شیر", slug: "milk" },
          { id: 1022, title: "ماست", slug: "yogurt" },
          { id: 1023, title: "پنیر", slug: "cheese" },
          { id: 1024, title: "کره و خامه", slug: "butter-cream" }
        ]
      },
      {
        id: 103,
        title: "میوه و سبزیجات",
        slug: "fruits-vegetables",
        children: [
          { id: 1031, title: "میوه تازه", slug: "fresh-fruits" },
          { id: 1032, title: "سبزیجات", slug: "vegetables" },
          { id: 1033, title: "سبزی خوردن", slug: "fresh-herbs" }
        ]
      },
      {
        id: 104,
        title: "گوشت و پروتئین",
        slug: "meat-protein",
        children: [
          { id: 1041, title: "گوشت قرمز", slug: "red-meat" },
          { id: 1042, title: "مرغ و ماهی", slug: "chicken-fish" },
          { id: 1043, title: "تخم مرغ", slug: "eggs" }
        ]
      },
      {
        id: 105,
        title: "نوشیدنی",
        slug: "drinks",
        children: [
          { id: 1051, title: "آب و آب معدنی", slug: "water" },
          { id: 1052, title: "نوشابه", slug: "soft-drinks" },
          { id: 1053, title: "آبمیوه", slug: "juice" },
          { id: 1054, title: "چای و قهوه", slug: "tea-coffee" }
        ]
      },
      {
        id: 106,
        title: "تنقلات و خشکبار",
        slug: "snacks",
        children: [
          { id: 1061, title: "چیپس و پفک", slug: "chips" },
          { id: 1062, title: "شکلات و شیرینی", slug: "chocolate-sweets" },
          { id: 1063, title: "آجیل و خشکبار", slug: "nuts-dried-fruits" }
        ]
      },
      {
        id: 107,
        title: "شوینده و بهداشتی",
        slug: "hygiene",
        children: [
          { id: 1071, title: "شوینده لباس", slug: "laundry" },
          { id: 1072, title: "شوینده ظروف", slug: "dishwashing" },
          { id: 1073, title: "بهداشت فردی", slug: "personal-care" }
        ]
      }
    ]
  },

  // 2. هایپرمارکت ایرانیان
  {
    storeId: 2,
    storeSlug: "iranian-hyper",
    categories: [
      {
        id: 201,
        title: "سوپرمارکت",
        slug: "supermarket",
        children: [
          { id: 2011, title: "مواد غذایی", slug: "food" },
          { id: 2012, title: "لبنیات", slug: "dairy" },
          { id: 2013, title: "نوشیدنی", slug: "drinks" }
        ]
      },
      {
        id: 202,
        title: "خانه و آشپزخانه",
        slug: "home-kitchen",
        children: [
          { id: 2021, title: "لوازم آشپزی", slug: "cooking-tools" },
          { id: 2022, title: "ظروف آشپزخانه", slug: "kitchenware" },
          { id: 2023, title: "نظافت منزل", slug: "home-cleaning" }
        ]
      },
      {
        id: 203,
        title: "آرایشی و بهداشتی",
        slug: "beauty-health",
        children: [
          { id: 2031, title: "مراقبت پوست", slug: "skin-care" },
          { id: 2032, title: "مراقبت مو", slug: "hair-care" },
          { id: 2033, title: "لوازم آرایشی", slug: "cosmetics" }
        ]
      },
      {
        id: 204,
        title: "کودک و نوزاد",
        slug: "baby",
        children: [
          { id: 2041, title: "پوشک", slug: "diapers" },
          { id: 2042, title: "غذای کودک", slug: "baby-food" },
          { id: 2043, title: "بهداشت کودک", slug: "baby-care" }
        ]
      }
    ]
  },

  // 3. سوپرمارکت بهار
  {
    storeId: 3,
    storeSlug: "bahar",
    categories: [
      {
        id: 301,
        title: "محصولات تازه",
        slug: "fresh-products",
        children: [
          { id: 3011, title: "میوه تازه", slug: "fresh-fruits" },
          { id: 3012, title: "سبزیجات تازه", slug: "fresh-vegetables" },
          { id: 3013, title: "سبزی خوردن", slug: "fresh-herbs" }
        ]
      },
      {
        id: 302,
        title: "لبنیات روزانه",
        slug: "daily-dairy",
        children: [
          { id: 3021, title: "شیر و ماست", slug: "milk-yogurt" },
          { id: 3022, title: "پنیر", slug: "cheese" },
          { id: 3023, title: "دوغ", slug: "doogh" }
        ]
      },
      {
        id: 303,
        title: "مواد غذایی",
        slug: "food",
        children: [
          { id: 3031, title: "برنج", slug: "rice" },
          { id: 3032, title: "حبوبات", slug: "legumes" },
          { id: 3033, title: "روغن", slug: "oil" }
        ]
      },
      {
        id: 304,
        title: "نوشیدنی و میان وعده",
        slug: "drinks-snacks",
        children: [
          { id: 3041, title: "آبمیوه", slug: "juice" },
          { id: 3042, title: "تنقلات", slug: "snacks" }
        ]
      }
    ]
  },

  // 4. خواربارفروشی گلستان
  {
    storeId: 4,
    storeSlug: "golestan",
    categories: [
      {
        id: 401,
        title: "حبوبات",
        slug: "legumes",
        children: [
          { id: 4011, title: "عدس", slug: "lentils" },
          { id: 4012, title: "نخود", slug: "chickpeas" },
          { id: 4013, title: "لوبیا", slug: "beans" }
        ]
      },
      {
        id: 402,
        title: "برنج و غلات",
        slug: "rice-grains",
        children: [
          { id: 4021, title: "برنج ایرانی", slug: "iranian-rice" },
          { id: 4022, title: "برنج خارجی", slug: "foreign-rice" },
          { id: 4023, title: "گندم و جو", slug: "wheat-barley" }
        ]
      },
      {
        id: 403,
        title: "روغن و چاشنی",
        slug: "oil-seasoning",
        children: [
          { id: 4031, title: "روغن خوراکی", slug: "cooking-oil" },
          { id: 4032, title: "ادویه", slug: "spices" },
          { id: 4033, title: "رب و سس", slug: "paste-sauce" }
        ]
      },
      {
        id: 404,
        title: "خشکبار",
        slug: "dried-goods",
        children: [
          { id: 4041, title: "آجیل", slug: "nuts" },
          { id: 4042, title: "خرما", slug: "dates" },
          { id: 4043, title: "کشمش و توت", slug: "raisins-mulberries" }
        ]
      }
    ]
  },

  // 5. سوپرمارکت شهروند
  {
    storeId: 5,
    storeSlug: "shahrvand",
    categories: [
      {
        id: 501,
        title: "خرید روزانه",
        slug: "daily-shopping",
        children: [
          { id: 5011, title: "صبحانه", slug: "breakfast" },
          { id: 5012, title: "مواد غذایی", slug: "food" },
          { id: 5013, title: "لبنیات", slug: "dairy" }
        ]
      },
      {
        id: 502,
        title: "خانه و نظافت",
        slug: "home-cleaning",
        children: [
          { id: 5021, title: "شوینده‌ها", slug: "detergents" },
          { id: 5022, title: "دستمال و کاغذ", slug: "paper-products" },
          { id: 5023, title: "لوازم منزل", slug: "household-items" }
        ]
      },
      {
        id: 503,
        title: "خوراکی و تنقلات",
        slug: "snacks-food",
        children: [
          { id: 5031, title: "شکلات", slug: "chocolate" },
          { id: 5032, title: "بیسکویت", slug: "biscuits" },
          { id: 5033, title: "چیپس", slug: "chips" }
        ]
      },
      {
        id: 504,
        title: "نوشیدنی",
        slug: "drinks",
        children: [
          { id: 5041, title: "نوشابه", slug: "soft-drinks" },
          { id: 5042, title: "آبمیوه", slug: "juice" },
          { id: 5043, title: "چای و قهوه", slug: "tea-coffee" }
        ]
      }
    ]
  },

  // 6. لبنیات و مواد غذایی صباح
  {
    storeId: 6,
    storeSlug: "sabah",
    categories: [
      {
        id: 601,
        title: "شیر",
        slug: "milk",
        children: [
          { id: 6011, title: "شیر پرچرب", slug: "full-fat-milk" },
          { id: 6012, title: "شیر کم چرب", slug: "low-fat-milk" },
          { id: 6013, title: "شیر طعم‌دار", slug: "flavored-milk" }
        ]
      },
      {
        id: 602,
        title: "ماست",
        slug: "yogurt",
        children: [
          { id: 6021, title: "ماست ساده", slug: "plain-yogurt" },
          { id: 6022, title: "ماست چکیده", slug: "strained-yogurt" },
          { id: 6023, title: "ماست میوه‌ای", slug: "fruit-yogurt" }
        ]
      },
      {
        id: 603,
        title: "پنیر",
        slug: "cheese",
        children: [
          { id: 6031, title: "پنیر سفید", slug: "white-cheese" },
          { id: 6032, title: "پنیر خامه‌ای", slug: "cream-cheese" },
          { id: 6033, title: "پنیر ورقه‌ای", slug: "sliced-cheese" }
        ]
      },
      {
        id: 604,
        title: "سایر لبنیات",
        slug: "other-dairy",
        children: [
          { id: 6041, title: "کره", slug: "butter" },
          { id: 6042, title: "خامه", slug: "cream" },
          { id: 6043, title: "دوغ", slug: "doogh" }
        ]
      }
    ]
  },

  // 7. پروتئینی نمونه
  {
    storeId: 7,
    storeSlug: "nemoneh",
    categories: [
      {
        id: 701,
        title: "گوشت قرمز",
        slug: "red-meat",
        children: [
          { id: 7011, title: "گوشت گوسفندی", slug: "lamb" },
          { id: 7012, title: "گوشت گوساله", slug: "beef" },
          { id: 7013, title: "چرخ‌کرده", slug: "minced-meat" }
        ]
      },
      {
        id: 702,
        title: "مرغ و ماکیان",
        slug: "poultry",
        children: [
          { id: 7021, title: "مرغ کامل", slug: "whole-chicken" },
          { id: 7022, title: "سینه و ران", slug: "chicken-parts" },
          { id: 7023, title: "بوقلمون", slug: "turkey" }
        ]
      },
      {
        id: 703,
        title: "ماهی و آبزیان",
        slug: "fish-seafood",
        children: [
          { id: 7031, title: "ماهی تازه", slug: "fresh-fish" },
          { id: 7032, title: "میگو", slug: "shrimp" },
          { id: 7033, title: "فیله ماهی", slug: "fish-fillet" }
        ]
      },
      {
        id: 704,
        title: "فرآورده‌های پروتئینی",
        slug: "processed-protein",
        children: [
          { id: 7041, title: "سوسیس و کالباس", slug: "sausage" },
          { id: 7042, title: "همبرگر", slug: "burger" },
          { id: 7043, title: "ناگت", slug: "nuggets" }
        ]
      }
    ]
  },

  // 8. میوه‌فروشی بهشتی
  {
    storeId: 8,
    storeSlug: "beheshti",
    categories: [
      {
        id: 801,
        title: "میوه‌های فصل",
        slug: "seasonal-fruits",
        children: [
          { id: 8011, title: "سیب", slug: "apple" },
          { id: 8012, title: "پرتقال و مرکبات", slug: "citrus" },
          { id: 8013, title: "انگور", slug: "grapes" },
          { id: 8014, title: "هندوانه و خربزه", slug: "melons" }
        ]
      },
      {
        id: 802,
        title: "سبزیجات",
        slug: "vegetables",
        children: [
          { id: 8021, title: "صیفی‌جات", slug: "vegetables-fruit" },
          { id: 8022, title: "سبزیجات برگی", slug: "leafy-vegetables" },
          { id: 8023, title: "ریشه‌ای‌ها", slug: "root-vegetables" }
        ]
      },
      {
        id: 803,
        title: "سبزی خوردن و معطر",
        slug: "herbs",
        children: [
          { id: 8031, title: "سبزی خوردن", slug: "fresh-herbs" },
          { id: 8032, title: "سبزی معطر", slug: "aromatic-herbs" }
        ]
      },
      {
        id: 804,
        title: "محصولات آماده",
        slug: "prepared-products",
        children: [
          { id: 8041, title: "سالاد آماده", slug: "ready-salad" },
          { id: 8042, title: "سبزی خردشده", slug: "chopped-vegetables" }
        ]
      }
    ]
  },

  // 9. سوپرمارکت الماس
  {
    storeId: 9,
    storeSlug: "almas",
    categories: [
      {
        id: 901,
        title: "تنقلات",
        slug: "snacks",
        children: [
          { id: 9011, title: "چیپس و پفک", slug: "chips-puffs" },
          { id: 9012, title: "پاپ‌کورن", slug: "popcorn" },
          { id: 9013, title: "کراکر", slug: "crackers" }
        ]
      },
      {
        id: 902,
        title: "شکلات و شیرینی",
        slug: "sweets",
        children: [
          { id: 9021, title: "شکلات", slug: "chocolate" },
          { id: 9022, title: "آبنبات و تافی", slug: "candy" },
          { id: 9023, title: "بیسکویت", slug: "biscuits" }
        ]
      },
      {
        id: 903,
        title: "نوشیدنی",
        slug: "drinks",
        children: [
          { id: 9031, title: "نوشابه", slug: "soft-drinks" },
          { id: 9032, title: "انرژی‌زا", slug: "energy-drinks" },
          { id: 9033, title: "آبمیوه", slug: "juice" }
        ]
      },
      {
        id: 904,
        title: "آجیل و خشکبار",
        slug: "nuts-dried-fruits",
        children: [
          { id: 9041, title: "آجیل", slug: "nuts" },
          { id: 9042, title: "خشکبار", slug: "dried-fruits" }
        ]
      }
    ]
  },

  // 10. خواربارفروشی امین
  {
    storeId: 10,
    storeSlug: "amin",
    categories: [
      {
        id: 1001,
        title: "برنج",
        slug: "rice",
        children: [
          { id: 10011, title: "برنج ایرانی", slug: "iranian-rice" },
          { id: 10012, title: "برنج هندی", slug: "indian-rice" },
          { id: 10013, title: "برنج پاکستانی", slug: "pakistani-rice" }
        ]
      },
      {
        id: 1002,
        title: "حبوبات",
        slug: "legumes",
        children: [
          { id: 10021, title: "عدس", slug: "lentils" },
          { id: 10022, title: "لوبیا", slug: "beans" },
          { id: 10023, title: "نخود و لپه", slug: "chickpeas-split-peas" }
        ]
      },
      {
        id: 1003,
        title: "ادویه و چاشنی",
        slug: "spices-seasoning",
        children: [
          { id: 10031, title: "ادویه", slug: "spices" },
          { id: 10032, title: "زعفران", slug: "saffron" },
          { id: 10033, title: "رب و چاشنی", slug: "paste-seasoning" }
        ]
      },
      {
        id: 1004,
        title: "خشکبار",
        slug: "dried-goods",
        children: [
          { id: 10041, title: "گردو و بادام", slug: "walnut-almond" },
          { id: 10042, title: "کشمش و خرما", slug: "raisins-dates" }
        ]
      }
    ]
  },

  // 11. سوپرمارکت سبزینه
  {
    storeId: 11,
    storeSlug: "sabzineh",
    categories: [
      {
        id: 1101,
        title: "محصولات ارگانیک",
        slug: "organic-products",
        children: [
          { id: 11011, title: "میوه ارگانیک", slug: "organic-fruits" },
          { id: 11012, title: "سبزی ارگانیک", slug: "organic-vegetables" },
          { id: 11013, title: "غلات ارگانیک", slug: "organic-grains" }
        ]
      },
      {
        id: 1102,
        title: "غذای سالم",
        slug: "healthy-food",
        children: [
          { id: 11021, title: "محصولات بدون قند", slug: "sugar-free" },
          { id: 11022, title: "محصولات رژیمی", slug: "diet-food" },
          { id: 11023, title: "غلات کامل", slug: "whole-grains" }
        ]
      },
      {
        id: 1103,
        title: "دمنوش و نوشیدنی طبیعی",
        slug: "herbal-drinks",
        children: [
          { id: 11031, title: "دمنوش گیاهی", slug: "herbal-tea" },
          { id: 11032, title: "آبمیوه طبیعی", slug: "natural-juice" }
        ]
      },
      {
        id: 1104,
        title: "خشکبار و مغزها",
        slug: "nuts-seeds",
        children: [
          { id: 11041, title: "مغزها", slug: "nuts" },
          { id: 11042, title: "دانه‌های خوراکی", slug: "edible-seeds" }
        ]
      }
    ]
  },

  // 12. هایپرمارکت خانواده
  {
    storeId: 12,
    storeSlug: "khanevadeh",
    categories: [
      {
        id: 1201,
        title: "خرید خانواده",
        slug: "family-shopping",
        children: [
          { id: 12011, title: "سبد صبحانه", slug: "breakfast-basket" },
          { id: 12012, title: "مواد غذایی", slug: "food" },
          { id: 12013, title: "لبنیات", slug: "dairy" }
        ]
      },
      {
        id: 1202,
        title: "خانه و آشپزخانه",
        slug: "home-kitchen",
        children: [
          { id: 12021, title: "ظروف", slug: "dishes" },
          { id: 12022, title: "لوازم آشپزی", slug: "cooking-tools" },
          { id: 12023, title: "نظافت منزل", slug: "home-cleaning" }
        ]
      },
      {
        id: 1203,
        title: "کودک و خانواده",
        slug: "baby-family",
        children: [
          { id: 12031, title: "غذای کودک", slug: "baby-food" },
          { id: 12032, title: "بهداشت کودک", slug: "baby-care" },
          { id: 12033, title: "محصولات مادر", slug: "mother-products" }
        ]
      },
      {
        id: 1204,
        title: "شوینده و بهداشتی",
        slug: "hygiene",
        children: [
          { id: 12041, title: "شوینده‌ها", slug: "detergents" },
          { id: 12042, title: "بهداشت فردی", slug: "personal-care" }
        ]
      }
    ]
  }
];

// دریافت منوی یک فروشگاه بر اساس شناسه
export function getStoreNavigation(storeId: number): NavigationItem[] {
  const store = stores.find(item => item.id === storeId);

  if (!store) {
    return [];
  }

  const storeMenu = navigation.find(
    item => item.storeId === store.id && item.storeSlug === store.slug
  );

  return storeMenu?.categories ?? [];
}
