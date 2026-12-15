
import { Outlet } from "react-router-dom";

import Header from "../components/layout/Header/Header";
import Navbar from "../components/layout/Navigation/Navbar";
import StoreNavigation from "../components/layout/Navigation/StoreNavigation";

export default function MainLayout() {
    return (
        <div className="main-layout">
            <Header />
            <StoreNavigation />
            <Navbar />
            <main>
                <Outlet />
            </main>
            <footer className="site-footer">
                <div className="container">
                    تمامی حقوق این فروشگاه محفوظ است.
                </div>
            </footer>
        </div>
    );
}
