
import { Link } from "react-router-dom";
import "./Header.css";

export default function Header() {
    return (
        <header className="site-header">

            <div className="header-top">
                <div className="container header-top-content">
                    <span>تجربه خرید آسان از فروشگاه‌های معتبر</span>
                    <span>پشتیبانی و ارتباط با ما</span>
                </div>
            </div>

            <div className="container header-main">

                <Link to="/" className="site-logo">
                    <span className="logo-icon">S</span>
                    <span>فروشگاه من</span>
                </Link>

                <div className="search-box">
                    <input
                        type="text"
                        placeholder="جست‌وجوی محصول، برند یا فروشگاه..."
                    />
                    <button type="button" aria-label="جست‌وجو">
                        🔍
                    </button>
                </div>

                <div className="header-actions">
                    <Link to="/login" className="login-button">
                        ورود | ثبت‌نام
                    </Link>

                    <Link to="/cart" className="cart-button">
                        🛒
                        <span>سبد خرید</span>
                    </Link>
                </div>

            </div>
        </header>
    );
}
