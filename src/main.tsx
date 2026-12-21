
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import App from "./App";

import { StoreProvider } from "./Context/StoreContext";
import { CartProvider } from "./Context/CartContext";
import { AuthProvider } from "./Context/AuthContext";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <StoreProvider>
                <CartProvider>
                     <AuthProvider>
                        <App />
                    </AuthProvider>
                </CartProvider>
            </StoreProvider>
        </BrowserRouter>
    </StrictMode>
);
