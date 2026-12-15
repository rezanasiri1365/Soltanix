
import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode
} from "react";

import type { Product } from "../data/productTypes";
import { useStore } from "./StoreContext";

export interface CartItem {
    product: Product;
    quantity: number;
}

interface StoreCarts {
    [storeId: number]: CartItem[];
}

interface CartContextType {
    items: CartItem[];
    totalItems: number;
    totalPrice: number;
    addToCart: (product: Product) => boolean;
    removeFromCart: (productId: number) => void;
    increaseQuantity: (productId: number) => void;
    decreaseQuantity: (productId: number) => void;
    clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(
    undefined
);

const STORAGE_KEY = "soltanix_carts";

export function CartProvider({
    children
}: {
    children: ReactNode;
}) {
    const { activeStoreId } = useStore();

    const [storeCarts, setStoreCarts] = useState<StoreCarts>(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) as StoreCarts : {};
        } catch {
            return {};
        }
    });

    // ذخیره سبد خرید تمام فروشگاه‌ها
    useEffect(() => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(storeCarts)
        );
    }, [storeCarts]);

    // سبد خرید فروشگاه فعال
    const items = storeCarts[activeStoreId] ?? [];

    // افزودن کالا
    const addToCart = (product: Product): boolean => {
        if (!product.isActive || product.stock <= 0) {
            return false;
        }

        if (!product.storeIds.includes(activeStoreId)) {
            return false;
        }

        setStoreCarts(previous => {
            const currentItems = previous[activeStoreId] ?? [];

            const existingItem = currentItems.find(
                item => item.product.id === product.id
            );

            if (existingItem) {
                if (existingItem.quantity >= product.stock) {
                    return previous;
                }

                return {
                    ...previous,
                    [activeStoreId]: currentItems.map(item =>
                        item.product.id === product.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    )
                };
            }

            return {
                ...previous,
                [activeStoreId]: [
                    ...currentItems,
                    { product, quantity: 1 }
                ]
            };
        });

        return true;
    };

    // حذف کالا
    const removeFromCart = (productId: number) => {
        setStoreCarts(previous => ({
            ...previous,
            [activeStoreId]: items.filter(
                item => item.product.id !== productId
            )
        }));
    };

    // افزایش تعداد
    const increaseQuantity = (productId: number) => {
        setStoreCarts(previous => ({
            ...previous,
            [activeStoreId]: (previous[activeStoreId] ?? []).map(item =>
                item.product.id === productId &&
                item.quantity < item.product.stock
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        }));
    };

    // کاهش تعداد
    const decreaseQuantity = (productId: number) => {
        setStoreCarts(previous => ({
            ...previous,
            [activeStoreId]: (previous[activeStoreId] ?? [])
                .map(item =>
                    item.product.id === productId
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0)
        }));
    };

    // خالی کردن سبد فروشگاه فعال
    const clearCart = () => {
        setStoreCarts(previous => ({
            ...previous,
            [activeStoreId]: []
        }));
    };

    const totalItems = items.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const totalPrice = items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    const value = useMemo(() => ({
        items,
        totalItems,
        totalPrice,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart
    }), [items, totalItems, totalPrice]);

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error(
            "useCart must be used inside CartProvider"
        );
    }

    return context;
}
