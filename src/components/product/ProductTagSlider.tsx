
import type { ProductTagItem } from "../../data/productTags";
import { getProductsByTag } from "../../data/productUtils";

import ProductCard from "./ProductCard";
import "./ProductTagSlider.css";

interface Props {
  tag: ProductTagItem;
  storeId: number;
}

function ProductTagSlider({ tag, storeId }: Props) {
  const tagProducts = getProductsByTag(tag.value, storeId);

  // اگر محصولی برای این تگ وجود نداشت، بخش نمایش داده نشود
  if (tagProducts.length === 0) {
    return null;
  }

  return (
    <section className="product-tag-slider" dir="rtl">
      <div className="product-tag-slider-header">
        <h2>{tag.label}</h2>
        <span>مشاهده محصولات</span>
      </div>

      <div className="product-tag-slider-list">
        {tagProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductTagSlider;
