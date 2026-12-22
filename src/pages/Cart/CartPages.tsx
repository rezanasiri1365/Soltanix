
import { useNavigate } from "react-router-dom";

import { useCart } from "../../Context/CartContext";
import { useStore } from "../../Context/StoreContext";

import "./CartPages.css";

function CartPages() {
    const navigate = useNavigate();

    const {
        carts,
        totalItems,
        totalPrice,
        increaseQuantity,
        decreaseQuantity,
        removeFromStoreCart,
        clearStoreCart
    } = useCart();

    const { stores } = useStore();

    const handleCheckout = () => {
        if (carts.length === 0 || totalItems === 0) {
            return;
        }

        navigate("/checkout");
    };

    return (
        <div className="page-container cart-page" dir="rtl">

            <h1 className="page-title">سبد خرید من</h1>

            {carts.length === 0 ? (
                <div className="cart-empty">
                    <div className="cart-icon">🛒</div>

                    <h2>سبد خرید شما خالی است</h2>

                    <p className="page-description">
                        از فروشگاه‌های مختلف محصولات موردنظر خود را انتخاب کنید.
                    </p>
                </div>
            ) : (
                <>
                    <div className="cart-overview">

                        <div>
                            <span>تعداد کل کالاها</span>
                            <strong>
                                {totalItems.toLocaleString("fa-IR")}
                            </strong>
                        </div>

                        <div>
                            <span>تعداد فروشگاه‌ها</span>
                            <strong>
                                {carts.length.toLocaleString("fa-IR")}
                            </strong>
                        </div>

                        <div>
                            <span>مجموع مبلغ سبدها</span>
                            <strong>
                                {totalPrice.toLocaleString("fa-IR")} تومان
                            </strong>
                        </div>

                    </div>

                    <div className="multi-cart-list">

                        {carts.map(cart => {

                            const store = stores.find(
                                item => item.id === cart.storeId
                            );

                            const storeTotalItems = cart.items.reduce(
                                (sum, item) => sum + item.quantity,
                                0
                            );

                            const storeTotalPrice = cart.items.reduce(
                                (sum, item) =>
                                    sum + item.product.price * item.quantity,
                                0
                            );

                            return (
                                <section
                                    className="store-cart-section"
                                    key={cart.storeId}
                                >

                                    <div className="store-cart-header">

                                        <div className="store-cart-title">

                                            <div className="store-cart-icon">
                                                🏪
                                            </div>

                                            <div>
                                                <h2>
                                                    {store?.name ?? `فروشگاه ${cart.storeId}`}
                                                </h2>

                                                <span>
                                                    {storeTotalItems.toLocaleString("fa-IR")} کالا
                                                </span>
                                            </div>

                                        </div>

                                        <button
                                            type="button"
                                            className="cart-clear-button"
                                            onClick={() =>
                                                clearStoreCart(cart.storeId)
                                            }
                                        >
                                            خالی کردن سبد
                                        </button>

                                    </div>

                                    <div className="store-cart-products">

                                        {cart.items.map(item => (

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

                                                    <h3>
                                                        {item.product.name}
                                                    </h3>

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
                                                                increaseQuantity(
                                                                    item.product.id,
                                                                    cart.storeId
                                                                )
                                                            }
                                                            disabled={
                                                                item.quantity >= item.product.stock
                                                            }
                                                            aria-label="افزایش تعداد"
                                                        >
                                                            +
                                                        </button>

                                                        <span>
                                                            {item.quantity.toLocaleString("fa-IR")}
                                                        </span>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                decreaseQuantity(
                                                                    item.product.id,
                                                                    cart.storeId
                                                                )
                                                            }
                                                            aria-label="کاهش تعداد"
                                                        >
                                                            −
                                                        </button>

                                                    </div>

                                                    <button
                                                        type="button"
                                                        className="cart-remove-button"
                                                        onClick={() =>
                                                            removeFromStoreCart(
                                                                cart.storeId,
                                                                item.product.id
                                                            )
                                                        }
                                                    >
                                                        حذف کالا
                                                    </button>

                                                </div>

                                                <div className="cart-item-total">

                                                    <span>جمع این کالا</span>

                                                    <strong>
                                                        {(item.product.price * item.quantity)
                                                            .toLocaleString("fa-IR")} تومان
                                                    </strong>

                                                </div>

                                            </article>

                                        ))}

                                    </div>

                                    <div className="store-cart-footer">

                                        <div className="store-cart-total">

                                            <span>
                                                مبلغ سفارش این فروشگاه
                                            </span>

                                            <strong>
                                                {storeTotalPrice.toLocaleString("fa-IR")} تومان
                                            </strong>

                                        </div>

                                    </div>

                                </section>
                            );

                        })}

                    </div>

                    {/* تسویه حساب یکپارچه کل سبدها */}
                    <div className="cart-final-checkout">

                        <div className="cart-final-total">
                            <span>مبلغ قابل پرداخت</span>

                            <strong>
                                {totalPrice.toLocaleString("fa-IR")} تومان
                            </strong>
                        </div>

                        <button
                            type="button"
                            className="cart-checkout-button"
                            onClick={handleCheckout}
                        >
                            ادامه و تسویه حساب
                        </button>

                    </div>

                </>
            )}

        </div>
    );
}

export default CartPages;
