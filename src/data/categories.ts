
export interface Category {
    id: number;
    title: string;
    slug: string;
    icon?: string;
    children?: Category[];
}

export const categories: Category[] = [
    {
        id: 1,
        title: "مواد غذایی و خواربار",
        slug: "grocery",
        children: [
            { id: 101, title: "برنج و حبوبات", slug: "rice-beans" },
            { id: 102, title: "ماکارونی و رشته", slug: "pasta" },
            { id: 103, title: "روغن و چربی", slug: "oil" },
            { id: 104, title: "قند و شکر", slug: "sugar" },
            { id: 105, title: "ادویه و چاشنی", slug: "spices" }
        ]
    },
    {
        id: 2,
        title: "لبنیات و تخم مرغ",
        slug: "dairy",
        children: [
            { id: 201, title: "شیر", slug: "milk" },
            { id: 202, title: "ماست", slug: "yogurt" },
            { id: 203, title: "پنیر", slug: "cheese" },
            { id: 204, title: "کره و خامه", slug: "butter-cream" },
            { id: 205, title: "تخم مرغ", slug: "eggs" }
        ]
    },
    {
        id: 3,
        title: "میوه و سبزیجات",
        slug: "fruits-vegetables",
        children: [
            { id: 301, title: "میوه تازه", slug: "fresh-fruit" },
            { id: 302, title: "سبزیجات", slug: "vegetables" },
            { id: 303, title: "صیفی جات", slug: "produce" },
            { id: 304, title: "سبزی آماده", slug: "prepared-herbs" }
        ]
    },
    {
        id: 4,
        title: "گوشت و پروتئین",
        slug: "meat-protein",
        children: [
            { id: 401, title: "گوشت قرمز", slug: "red-meat" },
            { id: 402, title: "مرغ و بوقلمون", slug: "chicken-turkey" },
            { id: 403, title: "ماهی و میگو", slug: "fish-shrimp" },
            { id: 404, title: "فرآورده های گوشتی", slug: "processed-meat" }
        ]
    },
    {
        id: 5,
        title: "نوشیدنی ها",
        slug: "drinks",
        children: [
            { id: 501, title: "آب معدنی", slug: "water" },
            { id: 502, title: "نوشابه", slug: "soft-drinks" },
            { id: 503, title: "آبمیوه", slug: "juice" },
            { id: 504, title: "چای و قهوه", slug: "tea-coffee" }
        ]
    },
    {
        id: 6,
        title: "تنقلات و خشکبار",
        slug: "snacks",
        children: [
            { id: 601, title: "چیپس و پفک", slug: "chips" },
            { id: 602, title: "شکلات و بیسکویت", slug: "chocolate-biscuits" },
            { id: 603, title: "آجیل و خشکبار", slug: "nuts" },
            { id: 604, title: "خرما و شیرینی", slug: "dates-sweets" }
        ]
    },
    {
        id: 7,
        title: "شوینده و بهداشتی",
        slug: "hygiene",
        children: [
            { id: 701, title: "شوینده لباس", slug: "laundry" },
            { id: 702, title: "شوینده ظروف", slug: "dishwashing" },
            { id: 703, title: "بهداشت فردی", slug: "personal-care" },
            { id: 704, title: "دستمال و سلولزی", slug: "tissue" }
        ]
    },
    {
        id: 8,
        title: "لوازم خانه",
        slug: "home",
        children: [
            { id: 801, title: "ظروف آشپزخانه", slug: "kitchenware" },
            { id: 802, title: "لوازم نظافت", slug: "cleaning-tools" },
            { id: 803, title: "لوازم مصرفی خانه", slug: "household" }
        ]
    }
];
