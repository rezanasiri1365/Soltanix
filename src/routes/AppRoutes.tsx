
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
import ProfilePage from "../pages/Auth/ProfilePage";

import CheckoutPage from "../pages/Checkout/CheckoutPage";

function AppRoutes() {
    return (
        <Routes>
            {/* انتخاب موقعیت */}
            <Route path="/" element={<LocationRoute />} />

            {/* احراز هویت */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/verify-code" element={<VerifyCodePage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/complete-profile" element={<CompleteProfilePage />} />

            {/* Layout مشترک فروشگاه */}
            <Route element={<MainLayout />}>
                <Route path="/home" element={<HomePages />} />

                <Route path="/store/:storeId" element={<StorePage />} />

                <Route
                    path="/store/:storeId/category/:categorySlug"
                    element={<CategoryPage />}
                />

                <Route
                    path="/product/:productId"
                    element={<ProductDetailsPage />}
                />

                <Route path="/cart" element={<CartPages />} />

                {/* تسویه حساب */}
                <Route path="/checkout" element={<CheckoutPage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
}

export default AppRoutes;
