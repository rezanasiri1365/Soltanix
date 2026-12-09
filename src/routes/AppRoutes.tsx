
import { Routes, Route } from "react-router-dom";

import LocationRoute from "./LocationRoute";

import HomePages from "../pages/Home/HomePages";
import StorePage from "../pages/Store/StorePage";
import ProductDetailsPage from "../pages/Product/ProductDetailspage";
import CartPages from "../pages/Cart/CartPages";
import NotFoundPage from "../pages/NotFound/NotFoundPage";

function AppRoutes() {
  return (
    <Routes>
        {/* صفحه انتخاب موقعیت */}
      <Route path="/" element={<LocationRoute />} />
      {/* صفحه اصلی فروشگاه */}
      <Route path="/home" element={<HomePages />} />
      <Route path="/store/:storeId" element={<StorePage />} />
      <Route path="/product/:productId" element={<ProductDetailsPage />} />
      <Route path="/cart" element={<CartPages />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
