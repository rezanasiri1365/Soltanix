
export interface Store {
    id: number;
    name: string;
    slug: string;
    description: string;
    rating: number;
    deliveryTime: number;
    tag?: string;
    logo: string;
    banner?: string;
    isActive: boolean;

    // نوع فروشگاه
    type: "main" | "branch" | "specialty";

    // شناسه فروشگاه والد، برای شعبه‌ها
    parentId?: number;
}

export const stores: Store[] = [
    {
        id: 1,
        name: "سوپرمارکت سلطانی",
        slug: "soltani",
        description: "تهران - فروش انواع مواد غذایی",
        rating: 4.9,
        deliveryTime: 40,
        tag: "برگزیده در کیفیت",
        logo: "/images/stores/soltani.png",
        banner: "/images/banners/soltani.webp",
        isActive: true,
        type: "main"
    },
    {
        id: 2,
        name: "هایپر میوه سلطانی",
        slug: "iranian-hyper",
        description: "انواع مواد غذایی و محصولات مصرفی",
        rating: 4.8,
        deliveryTime: 35,
        tag: "پرفروش",
        logo: "/images/stores/iranian-hyper.png",
        banner: "/images/banners/iranian-hyper.webp",
        isActive: true,
        type: "branch",
        parentId: 1
    },
    {
        id: 3,
        name: "هایپر نان سلطانی",
        slug: "bahar",
        description: "مواد غذایی و محصولات تازه",
        rating: 4.7,
        deliveryTime: 30,
        tag: "تازه و باکیفیت",
        logo: "/images/stores/bahar.png",
        banner: "/images/banners/bahar.webp",
        isActive: true,
        type: "branch",
        parentId: 1
    },
    {
        id: 4,
        name: "هایپر لبنیات سلطانی",
        slug: "golestan",
        description: "حبوبات، برنج، روغن و اقلام اساسی",
        rating: 4.6,
        deliveryTime: 45,
        tag: "قیمت مناسب",
        logo: "/images/stores/golestan.png",
        banner: "/images/banners/bahar.webp",
        isActive: true,
        type: "branch",
        parentId: 1
    },
    {
        id: 5,
        name: "سوپرمارکت شهروند",
        slug: "shahrvand",
        description: "سبد کامل کالاهای روزمره",
        rating: 4.8,
        deliveryTime: 40,
        tag: "تنوع محصولات",
        logo: "/images/stores/shahrvand.png",
        banner: "/images/banners/shahrvand.webp",
        isActive: true,
        type: "specialty"
    },
    {
        id: 6,
        name: "لبنیات و مواد غذایی صباح",
        slug: "sabah",
        description: "لبنیات، پنیر، شیر و فرآورده‌های تازه",
        rating: 4.7,
        deliveryTime: 25,
        tag: "محصولات تازه",
        logo: "/images/stores/sabah.png",
        banner: "/images/banners/sabah.webp",
        isActive: true,
        type: "specialty"
    },
    {
        id: 7,
        name: "پروتئینی نمونه",
        slug: "nemoneh",
        description: "گوشت، مرغ و محصولات پروتئینی",
        rating: 4.9,
        deliveryTime: 35,
        tag: "کیفیت ممتاز",
        logo: "/images/stores/nemoneh.png",
        banner: "/images/banners/nemoneh.webp",
        isActive: true,
        type: "specialty"
    },
    {
        id: 8,
        name: "میوه‌فروشی بهشتی",
        slug: "beheshti",
        description: "میوه و سبزیجات تازه روز",
        rating: 4.8,
        deliveryTime: 30,
        tag: "تازه‌چین",
        logo: "/images/stores/beheshti.png",
        banner: "/images/banners/beheshti.webp",
        isActive: true,
        type: "specialty"
    },
    {
        id: 9,
        name: "سوپرمارکت الماس",
        slug: "almas",
        description: "تنقلات، نوشیدنی و مواد غذایی",
        rating: 4.6,
        deliveryTime: 35,
        tag: "محبوب",
        logo: "/images/stores/almas.png",
        banner: "/images/banners/almas.webp",
        isActive: true,
        type: "specialty"
    },
    {
        id: 10,
        name: "خواربارفروشی امین",
        slug: "amin",
        description: "برنج، حبوبات، ادویه و خشکبار",
        rating: 4.7,
        deliveryTime: 45,
        tag: "اقتصادی",
        logo: "/images/stores/amin.png",
        banner: "/images/banners/sabzineh.webp",
        isActive: true,
        type: "specialty"
    },
    {
        id: 11,
        name: "سوپرمارکت سبزینه",
        slug: "sabzineh",
        description: "محصولات ارگانیک و مواد غذایی سالم",
        rating: 4.8,
        deliveryTime: 40,
        tag: "سلامت‌محور",
        logo: "/images/stores/sabzineh.png",
        banner: "/images/banners/sabzineh.webp",
        isActive: true,
        type: "specialty"
    },
    {
        id: 12,
        name: "هایپرمارکت خانواده",
        slug: "khanevadeh",
        description: "خرید روزانه و هفتگی خانواده",
        rating: 4.9,
        deliveryTime: 50,
        tag: "سبد خرید کامل",
        logo: "/images/stores/khanevadeh.png",
        banner: "/images/banners/khanevadeh.webp",
        isActive: true,
        type: "specialty"
    }
];
