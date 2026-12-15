
import { useCart } from "../../Context/CartContext";
import "./CartPages.css";

function CartPages() {

    const {
        items,
        totalItems,
        totalPrice,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart
    } = useCart();

    return (
        <div className="page-container cart-page" dir="rtl">

            <h1 className="page-title">سبد خرید</h1>

            {items.length === 0 ? (

                <div className="cart-empty">
                    <div className="cart-icon">🛒</div>

                    <h2>سبد خرید شما خالی است</h2>

                    <p className="page-description">
                        برای مشاهده محصولات، به فروشگاه موردنظر مراجعه کنید.
                    </p>
                </div>

            ) : (

                <div className="cart-layout">

                    {/* لیست محصولات */}
                    <section className="cart-items-section">

                        <div className="cart-section-header">
                            <h2>
                                محصولات انتخاب‌شده
                                ({totalItems.toLocaleString("fa-IR")})
                            </h2>

                            <button
                                type="button"
                                className="cart-clear-button"
                                onClick={clearCart}
                            >
                                حذف همه
                            </button>
                        </div>

                        {items.map(item => (

                            <article
                                className="cart-item"
                                key={item.product.id}
                            >

                                <img
                                    src={item.product.image}
                                    alt={item.product.name}
                                    className="cart-item-image"
                                />

                                <div className="cart-item-info">

                                    <h3>{item.product.name}</h3>

                                    <p>
                                        {item.product.brand} - {item.product.size}
                                    </p>

                                    <strong>
                                        {item.product.price.toLocaleString("fa-IR")} تومان
                                    </strong>

                                    <div className="cart-item-quantity">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                increaseQuantity(item.product.id)
                                            }
                                            disabled={
                                                item.quantity >= item.product.stock
                                            }
                                        >
                                            +
                                        </button>

                                        <span>
                                            {item.quantity.toLocaleString("fa-IR")}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                decreaseQuantity(item.product.id)
                                            }
                                        >
                                            −
                                        </button>

                                    </div>

                                    <button
                                        type="button"
                                        className="cart-remove-button"
                                        onClick={() =>
                                            removeFromCart(item.product.id)
                                        }
                                    >
                                        حذف کالا
                                    </button>

                                </div>

                                <div className="cart-item-total">

                                    <span>جمع این کالا</span>

                                    <strong>
                                        {(
                                            item.product.price * item.quantity
                                        ).toLocaleString("fa-IR")} تومان
                                    </strong>

                                </div>

                            </article>

                        ))}

                    </section>

                    {/* خلاصه سفارش */}
                    <aside className="cart-summary">

                        <h2>خلاصه سفارش</h2>

                        <div className="cart-summary-row">
                            <span>تعداد کالاها</span>
                            <strong>
                                {totalItems.toLocaleString("fa-IR")}
                            </strong>
                        </div>

                        <div className="cart-summary-row">
                            <span>مبلغ کل</span>
                            <strong>
                                {totalPrice.toLocaleString("fa-IR")} تومان
                            </strong>
                        </div>

                        <div className="cart-summary-total">
                            <span>مبلغ قابل پرداخت</span>
                            <strong>
                                {totalPrice.toLocaleString("fa-IR")} تومان
                            </strong>
                        </div>

                        <button
                            type="button"
                            className="cart-checkout-button"
                            onClick={() =>
                                alert("مرحله ثبت سفارش در ادامه پیاده‌سازی می‌شود.")
                            }
                        >
                            ادامه فرایند خرید
                        </button>

                    </aside>

                </div>

            )}

        </div>
    );
}

export default CartPages;
