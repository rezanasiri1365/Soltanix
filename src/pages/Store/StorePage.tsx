
import "./StorePage.css";

function StorePage() {
  return (
    <div className="page-container store-page">
      <div className="page-section">
        <h1 className="page-title">صفحه فروشگاه</h1>
        <p className="page-description">
          محصولات و اطلاعات فروشگاه انتخاب‌شده در این قسمت نمایش داده می‌شود.
        </p>
      </div>

      <div className="store-content">
        <div className="store-placeholder">
          محصولات فروشگاه در این قسمت قرار می‌گیرند.
        </div>
      </div>
    </div>
  );
}

export default StorePage;
