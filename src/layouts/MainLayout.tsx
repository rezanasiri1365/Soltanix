
import { Outlet } from "react-router-dom";

import Header from "../components/layout/Header/Header";
import Navbar from "../components/layout/Navigation/Navbar";
import StoreNavigation from "../components/layout/Navigation/StoreNavigation";
import ProductSearch from "../components/ProductSearch/ProductSearch";
import { useStore } from "../Context/StoreContext";
import { ProductProvider } from "../Context/ProductContext";

export default function MainLayout() {
    const { activeStoreId } = useStore();
    return (
       <ProductProvider>
        <div className="main-layout">
            <Header />
            <StoreNavigation />
            <Navbar />
            <ProductSearch scope="store" storeId={activeStoreId} />

            <main>
                <Outlet />
            </main>
            <footer className="site-footer">
                <div className="container">
                    تمامی حقوق این فروشگاه محفوظ است.
                </div>
            </footer>
        </div>
        </ProductProvider>
    );
}
