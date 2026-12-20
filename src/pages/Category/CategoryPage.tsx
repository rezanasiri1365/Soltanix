
import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import { products } from "../../data/products";
import { getStoreNavigation } from "../../data/navigation";
import { stores } from "../../data/stores";
import ProductCard from "../../components/product/ProductCard";
import { useStore } from "../../Context/StoreContext";

import {
  getProductCategoryNames,
  isProductInCategory,
} from "../../utils/categoryMapper";

import "./CategoryPage.css";

function CategoryPage() {
  const { storeId, categorySlug } = useParams<{
    storeId: string;
    categorySlug: string;
  }>();

  const { activeStoreId, setActiveStoreId } = useStore();

  const currentStoreId = Number(storeId);

  const currentStore = stores.find(
    (store) => store.id === currentStoreId
  );

  const storeCategories = getStoreNavigation(currentStoreId);

  useEffect(() => {
    if (
      currentStore &&
      activeStoreId !== currentStoreId
    ) {
      setActiveStoreId(currentStoreId);
    }
  }, [
    currentStore,
    currentStoreId,
    activeStoreId,
    setActiveStoreId
  ]);

  if (
    !storeId ||
    !categorySlug ||
    !Number.isInteger(currentStoreId) ||
    currentStoreId <= 0
  ) {
    return (
      <div className="category-page" dir="rtl">
        <div className="category-message">
          آدرس دسته‌بندی معتبر نیست.
        </div>
      </div>
    );
  }

  if (!currentStore) {
    return (
      <div className="category-page" dir="rtl">
        <div className="category-message">
          فروشگاه موردنظر پیدا نشد.
        </div>
      </div>
    );
  }

  const categoryNames = getProductCategoryNames(
    currentStoreId,
    storeCategories,
    categorySlug
  );

  if (!categoryNames) {
    return (
      <div className="category-page" dir="rtl">
        <div className="category-message">
          دسته‌بندی موردنظر پیدا نشد.
        </div>
      </div>
    );
  }

  const findCategory = (
    categories: typeof storeCategories
  ): (typeof storeCategories)[number] | undefined => {
    for (const category of categories) {
      if (category.slug === categorySlug) {
        return category;
      }

      if (category.children?.length) {
        const found = findCategory(category.children);

        if (found) {
          return found;
        }
      }
    }

    return undefined;
  };

  const selectedCategory = findCategory(storeCategories);

  const filteredProducts = products.filter((product) => {
    return (
      product.isActive &&
      product.storeIds.includes(currentStoreId) &&
      isProductInCategory(product.category, categoryNames)
    );
  });

  return (
    <main className="category-page" dir="rtl">
      <div className="category-container">

        <div className="category-breadcrumb">
          <Link to="/home">صفحه اصلی</Link>

          <span>/</span>

          <Link to={`/store/${currentStoreId}`}>
            {currentStore.name}
          </Link>

          <span>/</span>

          <strong>{selectedCategory?.title}</strong>
        </div>

        <section className="category-header">
          <div className="category-header-info">
            <span className="category-store-name">
              {currentStore.name}
            </span>

            <h1>{selectedCategory?.title}</h1>

            <p>
              محصولات موجود در دسته‌بندی {selectedCategory?.title}
            </p>
          </div>

          <div className="category-product-count">
            <strong>
              {filteredProducts.length.toLocaleString("fa-IR")}
            </strong>
            <span>محصول</span>
          </div>
        </section>

        {filteredProducts.length > 0 ? (
          <section className="category-products">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id}  product={product} storeId={currentStoreId} />
            ))}
          </section>
        ) : (
          <div className="category-empty">
            <div className="category-empty-icon">🛒</div>

            <h2>محصولی در این دسته‌بندی پیدا نشد</h2>

            <p>
              در حال حاضر محصول فعالی برای این دسته‌بندی ثبت نشده است.
            </p>

            <Link to={`/store/${currentStoreId}`}>
              مشاهده محصولات فروشگاه
            </Link>
          </div>
        )}

      </div>
    </main>
  );
}

export default CategoryPage;
