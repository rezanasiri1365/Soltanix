
import { useState } from "react";
import { Link } from "react-router-dom";
import { getStoreNavigation } from "../../../data/navigation";
import type { NavigationItem } from "../../../data/navigation";
import { useStore } from "../../../context/StoreContext";
import "./Navbar.css";


export default function Navbar() {
     const { activeStoreId } = useStore();
  const categories = getStoreNavigation(activeStoreId);

  const [openCategory, setOpenCategory] = useState<number | null>(null);

  const getCategoryLink = (category: NavigationItem) =>
    `/store/${activeStoreId}/category/${category.slug}`;

  return (
    <nav className="main-navbar" dir="rtl">
      <div className="container navbar-content">
        <div className="navbar-categories">
          {categories.map((category) => (
            <div
              className={`navbar-category ${
                openCategory === category.id ? "open" : ""
              }`}
              key={category.id}
              onMouseEnter={() => setOpenCategory(category.id)}
              onMouseLeave={() => setOpenCategory(null)}
            >
              <div className="navbar-category-header">
                <Link
                  to={getCategoryLink(category)}
                  className="navbar-category-link"
                  onClick={() => setOpenCategory(null)}
                >
                  {category.title}
                </Link>

                {category.children && category.children.length > 0 && (
                  <button
                    type="button"
                    className="navbar-category-toggle"
                    aria-label={`نمایش زیرگروه‌های ${category.title}`}
                    aria-expanded={openCategory === category.id}
                    onClick={() =>
                      setOpenCategory(
                        openCategory === category.id ? null : category.id
                      )
                    }
                  >
                    <span>⌄</span>
                  </button>
                )}
              </div>

              {category.children && category.children.length > 0 && (
                <div
                  className={`navbar-dropdown ${
                    openCategory === category.id ? "show" : ""
                  }`}
                >
                  {category.children.map((child) => (
                    <Link
                      key={child.id}
                      to={getCategoryLink(child)}
                      className="navbar-dropdown-link"
                      onClick={() => setOpenCategory(null)}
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
