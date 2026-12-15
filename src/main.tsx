
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import App from "./App";

import { StoreProvider } from "./Context/StoreContext";
import { CartProvider } from "./Context/CartContext";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <BrowserRouter>
            <StoreProvider>
                <CartProvider>
                    <App />
                </CartProvider>
            </StoreProvider>
        </BrowserRouter>
    </StrictMode>
);
