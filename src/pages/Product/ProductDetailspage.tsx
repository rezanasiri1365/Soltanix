
import "./ProductDetailsPage.css";

function ProductDetailsPage() {
  return (
    <div className="page-container product-page">
      <h1 className="page-title">جزئیات محصول</h1>

      <div className="product-details">
        <div className="product-image-placeholder">
          تصویر محصول
        </div>

        <div className="product-info">
          <h2>نام محصول</h2>

          <p className="page-description">
            توضیحات کامل محصول در این قسمت نمایش داده می‌شود.
          </p>

          <div className="product-price">
            ۲۵۰,۰۰۰ تومان
          </div>

          <button className="add-to-cart-button">
            افزودن به سبد خرید
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsPage;
