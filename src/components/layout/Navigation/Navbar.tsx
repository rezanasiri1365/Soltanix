
import { Link } from "react-router-dom";
import "./Navbar.css";

const categories = [
    "موبایل و دیجیتال",
    "مد و پوشاک",
    "خانه و آشپزخانه",
    "زیبایی و سلامت",
    "ورزش و سفر",
    "کتاب و لوازم تحریر",
];

export default function Navbar() {
    return (
        <nav className="main-navbar">
            <div className="container navbar-content">

                <div className="navbar-categories">
                    {categories.map((category, index) => (
                        <Link
                            to={`/category/${index + 1}`}
                            key={index}
                        >
                            {category}
                        </Link>
                    ))}
                </div>

                <Link to="/stores" className="stores-link">
                    فروشگاه‌های ما
                </Link>

            </div>
        </nav>
    );
}
