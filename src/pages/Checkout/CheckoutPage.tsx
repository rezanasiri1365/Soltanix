
import { Link } from "react-router-dom";

import { useAuth } from "../../Context/AuthContext";
import { useCart } from "../../Context/CartContext";
import { useStore } from "../../Context/StoreContext";

import "./CheckoutPage.css";

export default function CheckoutPage() {
    const { mobile, profile, isAuthenticated, isProfileCompleted } = useAuth();

    const { carts, totalItems, totalPrice } = useCart();

    const { stores } = useStore();

    if (!isAuthenticated) {
        return (
            <div className="page-container checkout-page" dir="rtl">
                <div className="checkout-message">
                    <h2>برای ادامه ابتدا وارد حساب کاربری شوید</h2>
                    <Link to="/login" className="checkout-primary-link">
                        ورود به حساب کاربری
                    </Link>
                </div>
            </div>
        );
    }

    if (!isProfileCompleted || !profile) {
        return (
            <div className="page-container checkout-page" dir="rtl">
                <div className="checkout-message">
                    <h2>اطلاعات حساب کاربری شما تکمیل نشده است</h2>
                    <p>برای ثبت سفارش، ابتدا نام و آدرس تحویل را تکمیل کنید.</p>
                    <Link to="/complete-profile" className="checkout-primary-link">
                        تکمیل اطلاعات کاربری
                    </Link>
                </div>
            </div>
        );
    }

    if (carts.length === 0 || totalItems === 0) {
        return (
            <div className="page-container checkout-page" dir="rtl">
                <div className="checkout-message">
                    <h2>سبد خرید شما خالی است</h2>
                    <Link to="/home" className="checkout-primary-link">
                        بازگشت به فروشگاه
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="page-container checkout-page" dir="rtl">

            <h1 className="page-title">تسویه حساب</h1>

            <div className="checkout-layout">

                <div className="checkout-main">

                    {/* Customer Information */}
                    <section className="checkout-card">

                        <div className="checkout-card-header">
                            <h2>اطلاعات مشتری</h2>
                            <Link to="/complete-profile?returnTo=checkout">    ویرایش اطلاعات</Link>
                        </div>

                        <div className="checkout-customer-info">

                            <div>
                                <span>نام و نام خانوادگی</span>
                                <strong>
                                    {profile.firstName} {profile.lastName}
                                </strong>
                            </div>

                            <div>
                                <span>شماره موبایل</span>
                                <strong>{mobile}</strong>
                            </div>

                        </div>

                    </section>

                    {/* Delivery Address */}
                    <section className="checkout-card">

                        <div className="checkout-card-header">
                            <h2>آدرس تحویل سفارش</h2>
                            <Link to="/complete-profile?returnTo=checkout">    ویرایش آدرس</Link>
                        </div>

                       <div className="checkout-address">

    <div className="checkout-address-icon">📍</div>

    <div>
        <strong>
            {[profile.address.province, profile.address.city]
                .filter(Boolean)
                .join("، ") || "آدرس تحویل"}
        </strong>

        <p>{profile.address.description}</p>

        {profile.address.postalCode && (
            <span>
                کد پستی: {profile.address.postalCode}
            </span>
        )}
    </div>

</div>

                    </section>

                    {/* Orders By Store */}
                    <section className="checkout-card">

                        <div className="checkout-card-header">
                            <h2>خلاصه سفارش‌ها</h2>
                            <Link to="/cart">ویرایش سبد خرید</Link>
                        </div>

                        <div className="checkout-store-list">

                            {carts.map(cart => {

                                const store = stores.find(
                                    item => item.id === cart.storeId
                                );

                                const storeTotal = cart.items.reduce(
                                    (sum, item) =>
                                        sum + item.product.price * item.quantity,
                                    0
                                );

                                return (
                                    <div
                                        className="checkout-store"
                                        key={cart.storeId}
                                    >

                                        <div className="checkout-store-header">
                                            <h3>
                                                🏪 {store?.name ?? `فروشگاه ${cart.storeId}`}
                                            </h3>

                                            <span>
                                                {cart.items.length.toLocaleString("fa-IR")} نوع کالا
                                            </span>
                                        </div>

                                        <div className="checkout-products">

                                            {cart.items.map(item => (
                                                <div
                                                    className="checkout-product"
                                                    key={item.product.id}
                                                >

                                                    <img
                                                        src={item.product.image}
                                                        alt={item.product.name}
                                                    />

                                                    <div className="checkout-product-info">
                                                        <strong>{item.product.name}</strong>

                                                        <span>
                                                            تعداد: {item.quantity.toLocaleString("fa-IR")}
                                                        </span>
                                                    </div>

                                                    <strong className="checkout-product-price">
                                                        {(item.product.price * item.quantity)
                                                            .toLocaleString("fa-IR")} تومان
                                                    </strong>

                                                </div>
                                            ))}

                                        </div>

                                        <div className="checkout-store-total">
                                            <span>جمع این فروشگاه</span>
                                            <strong>
                                                {storeTotal.toLocaleString("fa-IR")} تومان
                                            </strong>
                                        </div>

                                    </div>
                                );
                            })}

                        </div>

                    </section>

                </div>

                {/* Invoice Summary */}
                <aside className="checkout-sidebar">

                    <section className="checkout-card checkout-summary">

                        <h2>صورتحساب نهایی</h2>

                        <div className="checkout-summary-row">
                            <span>تعداد کل کالاها</span>
                            <strong>{totalItems.toLocaleString("fa-IR")}</strong>
                        </div>

                        <div className="checkout-summary-row">
                            <span>تعداد فروشگاه‌ها</span>
                            <strong>{carts.length.toLocaleString("fa-IR")}</strong>
                        </div>

                        <div className="checkout-summary-row">
                            <span>جمع مبلغ کالاها</span>
                            <strong>
                                {totalPrice.toLocaleString("fa-IR")} تومان
                            </strong>
                        </div>

                        <div className="checkout-summary-row">
                            <span>هزینه ارسال</span>
                            <strong>محاسبه در مرحله بعد</strong>
                        </div>

                        <div className="checkout-summary-total">
                            <span>مبلغ نهایی</span>
                            <strong>
                                {totalPrice.toLocaleString("fa-IR")} تومان
                            </strong>
                        </div>

                        <button
                            type="button"
                            className="checkout-submit-button"
                            disabled
                        >
                            ثبت سفارش و پرداخت
                        </button>

                        <p className="checkout-payment-note">
                            امکان ثبت سفارش و پرداخت پس از اتصال سرویس ثبت سفارش و درگاه پرداخت فعال خواهد شد.
                        </p>

                    </section>

                </aside>

            </div>

        </div>
    );
}
