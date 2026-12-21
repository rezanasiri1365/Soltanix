
import { Link } from "react-router-dom";
import { ShoppingCart, Search, UserRound, MapPin } from "lucide-react";

import { useCart } from "../../../Context/CartContext";
import { useAuth } from "../../../Context/AuthContext";
import "./Header.css";

export default function Header() {
    const { totalItems } = useCart();
    const {mobile,isAuthenticated,isProfileCompleted,logout,} = useAuth();

    return (
        <header className="site-header">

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

            <div className="container header-main">

                <Link to="/" className="site-logo">
                    <span className="logo-icon">S</span>
                    <span>فروشگاه من</span>
                </Link>

                <div className="search-box">
                    <input type="text" placeholder="جست‌وجوی محصول، برند یا فروشگاه..." />

                    <button type="button" aria-label="جست‌وجو">
                        <Search size={20} />
                    </button>
                </div>

                <div className="header-actions">
                    {isAuthenticated ? (
                         <div className="customer-account">
    <Link to="/profile" className="login-button">
        <UserRound size={18} />
        <span dir="ltr">{mobile}</span>
    </Link>

    <div className="customer-account-links">
        {!isProfileCompleted && (
            <Link to="/complete-profile" className="complete-profile-link">
                تکمیل ثبت‌نام
            </Link>
        )}

        <button type="button" className="logout-button" onClick={logout}>
            خروج
        </button>
    </div>
</div>
                        ):( <Link to="/login" className="login-button">
                        <UserRound size={18} />
                        <span>ورود | ثبت‌نام</span>
                    </Link>)}
                   

                    <Link to="/cart" className="cart-button">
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
