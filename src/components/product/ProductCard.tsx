
import type { Product } from "../../data/productTypes";
import "./ProductCard.css";

interface Props {
  product: Product;
}

function ProductCard({ product }: Props) {
  return (
    <article className="product-card" dir="rtl">
      <div className="product-card-image">
        {product.discountPercent > 0 && (
          <span className="product-discount">
            {product.discountPercent}٪ تخفیف
          </span>
        )}

        <img src={product.image} alt={product.name} loading="lazy" />
      </div>

      <div className="product-card-content">
        <h3>{product.name}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-card-meta">
          <span>{product.brand}</span>
          <span>{product.size}</span>
        </div>

        <div className="product-price">
          <strong>
            {product.price.toLocaleString("fa-IR")} تومان
          </strong>

          {product.oldPrice !== null &&
            product.oldPrice > product.price && (
              <del>
                {product.oldPrice.toLocaleString("fa-IR")} تومان
              </del>
            )}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
