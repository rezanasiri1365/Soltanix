
import { Routes, Route } from "react-router-dom";

import LocationRoute from "./LocationRoute";
import MainLayout from "../layouts/MainLayout";

import HomePages from "../pages/Home/HomePages";
import StorePage from "../pages/Store/StorePage";
import ProductDetailsPage from "../pages/Product/ProductDetailspage";
import CartPages from "../pages/Cart/CartPages";
import CategoryPage from "../pages/Category/CategoryPage";
import NotFoundPage from "../pages/NotFound/NotFoundPage";

function AppRoutes() {
  return (
    <Routes>
      {/* انتخاب موقعیت بدون Header فروشگاه */}
      <Route path="/" element={<LocationRoute />} />

      {/* Layout مشترک فروشگاه */}
      <Route element={<MainLayout />}>
        <Route path="/home" element={<HomePages />} />

        <Route path="/store/:storeId" element={<StorePage />} />

        {/* صفحه محصولات هر دسته‌بندی */}
        <Route
          path="/store/:storeId/category/:categorySlug"
          element={<CategoryPage />}
        />

        <Route
          path="/product/:productId"
          element={<ProductDetailsPage />}
        />

        <Route path="/cart" element={<CartPages />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
