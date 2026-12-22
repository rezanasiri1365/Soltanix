
import { Link } from "react-router-dom";
import {
    ShoppingCart,
    Search,
    UserRound,
    MapPin,
} from "lucide-react";

import { useCart } from "../../../Context/CartContext";
import { useAuth } from "../../../Context/AuthContext";
import { useStore } from "../../../Context/StoreContext";

import "./Header.css";

export default function Header() {
    const { totalItems } = useCart();

    const {
        mobile,
        isAuthenticated,
        isProfileCompleted,
        logout,
    } = useAuth();

    const {
        stores,
        activeStoreId,
    } = useStore();

    // فروشگاه فعال از StoreContext دریافت می‌شود
    const activeStore =
        stores.find(store => store.id === activeStoreId) ??
        stores.find(store => store.isActive) ??
        stores[0];

    // ساخت آدرس صحیح لوگو
    const getStoreLogo = (logo?: string) => {
        if (!logo) return "";

        if (/^https?:\/\//i.test(logo)) {
            return logo;
        }

        const baseUrl = import.meta.env.BASE_URL;
        const cleanLogo = logo.replace(/^\/+/, "");

        return `${baseUrl}${cleanLogo}`;
    };

    const storeLogo = getStoreLogo(activeStore?.logo);

    return (
        <header className="site-header">

            {/* Header Top */}
            <div className="header-top">
                <div className="container header-top-content">

                    <div className="header-location">
                        <MapPin size={16} />

                        <span>موقعیت مکانی:</span>

                        <Link to="/">
                            انتخاب یا تغییر موقعیت
                        </Link>
                    </div>

                    <span>پشتیبانی و ارتباط با ما</span>

                </div>
            </div>

            {/* Header Main */}
            <div className="container header-main">

                {/* Store Logo */}
                <Link to="/" className="site-logo">

                    {storeLogo && (
                        <img
                            src={storeLogo}
                            alt={activeStore?.name ?? "Soltanix"}
                            className="site-logo-image"
                        />
                    )}

                    <span>
                        {activeStore?.name ?? "فروشگاه سلطانی"}
                    </span>

                </Link>

                {/* Search */}
                <div className="search-box">

                    <input
                        type="text"
                        placeholder="جست‌وجوی محصول، برند یا فروشگاه..."
                    />

                    <button
                        type="button"
                        aria-label="جست‌وجو"
                    >
                        <Search size={20} />
                    </button>

                </div>

                {/* Header Actions */}
                <div className="header-actions">

                    {/* Customer Account */}
                    {isAuthenticated ? (

                        <div className="customer-account">

                            <Link
                                to="/profile"
                                className="login-button"
                            >
                                <UserRound size={18} />

                                <span dir="ltr">
                                    {mobile}
                                </span>
                            </Link>

                            <div className="customer-account-links">

                                {!isProfileCompleted && (
                                    <Link
                                        to="/complete-profile"
                                        className="complete-profile-link"
                                    >
                                        تکمیل ثبت‌نام
                                    </Link>
                                )}

                                <button
                                    type="button"
                                    className="logout-button"
                                    onClick={logout}
                                >
                                    خروج
                                </button>

                            </div>

                        </div>

                    ) : (

                        <Link
                            to="/login"
                            className="login-button"
                        >
                            <UserRound size={18} />

                            <span>ورود | ثبت‌نام</span>
                        </Link>

                    )}

                    {/* Shopping Cart */}
                    <Link
                        to="/cart"
                        className="cart-button"
                    >

                        <span className="cart-icon-wrapper">

                            <ShoppingCart size={23} />

                            {totalItems > 0 && (
                                <span className="cart-count">
                                    {totalItems.toLocaleString("fa-IR")}
                                </span>
                            )}

                        </span>

                        <span>سبد خرید</span>

                    </Link>

                </div>

            </div>

        </header>
    );
}
