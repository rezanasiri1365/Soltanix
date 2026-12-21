
import { Routes, Route } from "react-router-dom";

import LocationRoute from "./LocationRoute";
import MainLayout from "../layouts/MainLayout";

import HomePages from "../pages/Home/HomePages";
import StorePage from "../pages/Store/StorePage";
import ProductDetailsPage from "../pages/Product/ProductDetailspage";
import CartPages from "../pages/Cart/CartPages";
import CategoryPage from "../pages/Category/CategoryPage";
import NotFoundPage from "../pages/NotFound/NotFoundPage";
import LoginPage from "../pages/Auth/LoginPage";
import VerifyCodePage from "../pages/Auth/VerifyCodePage";
import CompleteProfilePage from "../pages/Auth/CompleteProfilePage";
import ProfilePage from "../pages/Auth/ProfilePage.tsx";

function AppRoutes() {
  return (
    <Routes>
      {/* انتخاب موقعیت بدون Header فروشگاه */}
      <Route path="/" element={<LocationRoute />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/verify-code" element={<VerifyCodePage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/complete-profile" element={<CompleteProfilePage />} />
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
