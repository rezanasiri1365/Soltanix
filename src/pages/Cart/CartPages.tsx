
import "./CartPages.css";

function CartPages() {
  return (
    <div className="page-container cart-page">
      <h1 className="page-title">سبد خرید</h1>

      <div className="cart-empty">
        <div className="cart-icon">🛒</div>
        <h2>سبد خرید شما خالی است</h2>
        <p className="page-description">
          برای مشاهده محصولات، به فروشگاه موردنظر مراجعه کنید.
        </p>
      </div>
    </div>
  );
}

export default CartPages;
