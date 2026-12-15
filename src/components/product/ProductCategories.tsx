
import { Link } from "react-router-dom";
import {
    Milk,
    Apple,
    Beef,
    Wheat,
    Pill,
    Coffee,
    Cookie,
    ShoppingBasket
} from "lucide-react";

import { useStore } from "../../Context/StoreContext";
import "./ProductCategories.css";

const categories = [
  { id: 1, title: "لبنیات", slug: "dairy", icon: Milk },
  { id: 2, title: "میوه و سبزیجات", slug: "fruits", icon: Apple },
  { id: 3, title: "گوشت و پروتئین", slug: "meat", icon: Beef },
  { id: 4, title: "نان و غلات", slug: "bread", icon: Wheat },
  { id: 5, title: "دارو و بهداشتی", slug: "health", icon: Pill },
  { id: 6, title: "نوشیدنی", slug: "drinks", icon: Coffee },
  { id: 7, title: "تنقلات", slug: "snacks", icon: Cookie },
  { id: 8, title: "مواد غذایی", slug: "food", icon: ShoppingBasket },
];

export default function ProductCategories() {
  const { activeStoreId } = useStore();

  return (
    <section className="product-categories" dir="rtl">
      <div className="container">
        <div className="product-categories-header">
          <h2>دسته‌بندی محصولات</h2>
          <span>دسته‌بندی‌های فروشگاه</span>
        </div>

        <div className="product-categories-grid">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.id}
                to={`/store/${activeStoreId}/category/${category.slug}`}
                className="product-category-card"
              >
                <div className="product-category-icon">
                  <Icon size={30} strokeWidth={1.7} />
                </div>

                <span>{category.title}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
