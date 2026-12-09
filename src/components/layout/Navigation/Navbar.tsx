
import { useState } from "react";
import { Link } from "react-router-dom";

import { categories } from "../../../data/categories";
import "./Navbar.css";

export default function Navbar() {

    const [activeCategory, setActiveCategory] =
        useState<number | null>(null);

    return (
        <nav className="main-navbar" dir="rtl">
            <div className="container navbar-content">

                <div className="navbar-categories">

                    {categories.map(category => (
                        <div
                            key={category.id}
                            className={`navbar-item ${
                                activeCategory === category.id
                                    ? "active"
                                    : ""
                            }`}
                            onMouseEnter={() =>
                                setActiveCategory(category.id)
                            }
                        >
                            <Link to={`/category/${category.slug}`}>
                                {category.title}
                            </Link>

                            {category.children &&
                                activeCategory === category.id && (

                                <div className="mega-menu">
                                    {category.children.map(child => (
                                        <Link
                                            key={child.id}
                                            to={`/category/${category.slug}/${child.slug}`}
                                            className="mega-menu-item"
                                        >
                                            {child.title}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}

                </div>

                <Link to="/stores" className="stores-link">
                    فروشگاه‌های ما
                </Link>

            </div>
        </nav>
    );
}
