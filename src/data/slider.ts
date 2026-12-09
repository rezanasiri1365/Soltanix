
export interface Slide {
  id: number;
  title: string;
  image: string;
  buttonText: string;
}

export interface StoreSlider {
  storeId: number;
  storeName: string;
  slides: Slide[];
}

export const storeSliders: StoreSlider[] = [
  {
    storeId: 1,
    storeName: "سوپرمارکت سلطانی",
    slides: [
      {
        id: 1,
        title: "تخفیف ویژه محصولات سلطانی",
        image: "/images/sliders/soltani/slide-1.jpg",
        buttonText: "مشاهده محصولات",
      },
      {
        id: 2,
        title: "محصولات جدید سلطانی",
        image: "/images/sliders/soltani/slide-2.jpg",
        buttonText: "مشاهده محصولات",
      },
      {
        id: 3,
        title: "پیشنهادهای ویژه",
        image: "/images/sliders/soltani/slide-3.jpg",
        buttonText: "مشاهده محصولات",
      },
      {
        id: 4,
        title: "محصولات پرفروش",
        image: "/images/sliders/soltani/slide-4.jpg",
        buttonText: "مشاهده محصولات",
      },
      {
        id: 5,
        title: "جشنواره تخفیف",
        image: "/images/sliders/soltani/slide-5.jpg",
        buttonText: "مشاهده محصولات",
      },
    ],
  },
 {
  storeId: 2,
  storeName: "هایپرمارکت ایرانیان",
  slides: [
    {
      id: 1,
      title: "تخفیف ویژه محصولات ایرانیان",
      image: "/images/sliders/iranian-hyper/slide-1.jpg",
      buttonText: "مشاهده محصولات",
    },
    {
      id: 2,
      title: "تازه‌ترین محصولات سوپرمارکتی",
      image: "/images/sliders/iranian-hyper/slide-2.jpg",
      buttonText: "مشاهده محصولات",
    },
    {
      id: 3,
      title: "پیشنهادهای ویژه خرید روزانه",
      image: "/images/sliders/iranian-hyper/slide-3.jpg",
      buttonText: "مشاهده محصولات",
    },
    {
      id: 4,
      title: "محصولات پرفروش هایپرمارکت",
      image: "/images/sliders/iranian-hyper/slide-4.jpg",
      buttonText: "مشاهده محصولات",
    },
    {
      id: 5,
      title: "جشنواره بزرگ تخفیف ایرانیان",
      image: "/images/sliders/iranian-hyper/slide-5.jpg",
      buttonText: "مشاهده محصولات",
    },
  ],
},
 {
  storeId: 3,
  storeName: "سوپرمارکت بهار",
  slides: [
    {
      id: 1,
      title: "تخفیف ویژه محصولات بهار",
      image: "/images/sliders/bahar/slide-1.jpg",
      buttonText: "مشاهده محصولات",
    },
    {
      id: 2,
      title: "تازه‌ترین محصولات بهار",
      image: "/images/sliders/bahar/slide-2.jpg",
      buttonText: "مشاهده محصولات",
    },
    {
      id: 3,
      title: "پیشنهادهای ویژه خرید روزانه",
      image: "/images/sliders/bahar/slide-3.jpg",
      buttonText: "مشاهده محصولات",
    },
    {
      id: 4,
      title: "محصولات تازه و پرفروش",
      image: "/images/sliders/bahar/slide-4.jpg",
      buttonText: "مشاهده محصولات",
    },
    {
      id: 5,
      title: "جشنواره بهاری تخفیف‌ها",
      image: "/images/sliders/bahar/slide-5.jpg",
      buttonText: "مشاهده محصولات",
    },
  ],
},
{
  storeId: 4,
  storeName: "خواربارفروشی گلستان",
  slides: [
    {
      id: 1,
      title: "خرید اقتصادی، زندگی بهتر",
      image: "/images/sliders/golestan/slide-1.jpg",
      buttonText: "مشاهده محصولات",
    },
    {
      id: 2,
      title: "برنج باکیفیت برای سفره ایرانی",
      image: "/images/sliders/golestan/slide-2.jpg",
      buttonText: "مشاهده محصولات",
    },
    {
      id: 3,
      title: "حبوبات تازه و مرغوب",
      image: "/images/sliders/golestan/slide-3.jpg",
      buttonText: "مشاهده محصولات",
    },
    {
      id: 4,
      title: "همراه همیشگی آشپزخانه شما",
      image: "/images/sliders/golestan/slide-4.jpg",
      buttonText: "مشاهده محصولات",
    },
  ],
},
];
