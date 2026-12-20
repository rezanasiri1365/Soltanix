
import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
    useCallback,
    type ReactNode
} from "react";

import type { Product } from "../data/productTypes";
import { useStore } from "./StoreContext";

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface StoreCart {
    storeId: number;
    items: CartItem[];
}

type StoreCarts = Record<number, CartItem[]>;

interface CartContextType {
    // همه سبدهای خرید
    carts: StoreCart[];
    cartStoreIds: number[];

    // سبد فروشگاه فعال
    items: CartItem[];

    // مجموع همه سبدها
    totalItems: number;
    totalPrice: number;

    // مجموع سبد فروشگاه فعال
    currentStoreTotalItems: number;
    currentStoreTotalPrice: number;

    // عملیات سبد خرید
    getCartByStore: (storeId: number) => CartItem[];
    getStoreTotalItems: (storeId: number) => number;
    getStoreTotalPrice: (storeId: number) => number;

    addToCart: (product: Product, storeId: number) => boolean;
    removeFromCart: (productId: number) => void;
    removeFromStoreCart: (storeId: number, productId: number) => void;

    increaseQuantity: (productId: number, storeId: number) => void;
    decreaseQuantity: (productId: number, storeId: number) => void;

    clearCart: () => void;
    clearStoreCart: (storeId: number) => void;
    clearAllCarts: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = "soltanix_carts";

export function CartProvider({ children }: { children: ReactNode }) {
    const { activeStoreId } = useStore();

    const [storeCarts, setStoreCarts] = useState<StoreCarts>(() => {
        try {
            // ابتدا ساختار چندسبدی قبلی را می‌خوانیم.
            const savedCarts = localStorage.getItem(STORAGE_KEY);

            if (savedCarts) {
                return JSON.parse(savedCarts) as StoreCarts;
            }

            // مهاجرت از نسخه تک‌سبدی
            const singleCart = localStorage.getItem("soltanix_cart_single");

            if (singleCart) {
                const parsed = JSON.parse(singleCart) as {
                    storeId: number | null;
                    items: CartItem[];
                };

                if (parsed.storeId !== null && parsed.items.length > 0) {
                    return {
                        [parsed.storeId]: parsed.items
                    };
                }
            }

            return {};
        } catch {
            return {};
        }
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(storeCarts));
    }, [storeCarts]);

    // سبد فروشگاه فعال
    const items = storeCarts[activeStoreId] ?? [];

    // تبدیل ساختار ذخیره‌سازی به آرایه سبدها
    const carts = useMemo<StoreCart[]>(
        () =>
            Object.entries(storeCarts)
                .filter(([, items]) => items.length > 0)
                .map(([storeId, items]) => ({
                    storeId: Number(storeId),
                    items
                })),
        [storeCarts]
    );

    const cartStoreIds = useMemo(
        () => carts.map(cart => cart.storeId),
        [carts]
    );

    // محاسبه تعداد کل کالاهای همه فروشگاه‌ها
    const totalItems = useMemo(
        () =>
            carts.reduce(
                (sum, cart) =>
                    sum + cart.items.reduce(
                        (itemSum, item) => itemSum + item.quantity,
                        0
                    ),
                0
            ),
        [carts]
    );

    // محاسبه مبلغ کل همه فروشگاه‌ها
    const totalPrice = useMemo(
        () =>
            carts.reduce(
                (sum, cart) =>
                    sum + cart.items.reduce(
                        (itemSum, item) =>
                            itemSum + item.product.price * item.quantity,
                        0
                    ),
                0
            ),
        [carts]
    );

    const getCartByStore = useCallback(
        (storeId: number) => storeCarts[storeId] ?? [],
        [storeCarts]
    );

    const getStoreTotalItems = useCallback(
        (storeId: number) =>
            (storeCarts[storeId] ?? []).reduce(
                (sum, item) => sum + item.quantity,
                0
            ),
        [storeCarts]
    );

    const getStoreTotalPrice = useCallback(
        (storeId: number) =>
            (storeCarts[storeId] ?? []).reduce(
                (sum, item) =>
                    sum + item.product.price * item.quantity,
                0
            ),
        [storeCarts]
    );

    // افزودن محصول به سبد فروشگاه فعال
    const addToCart = useCallback((product: Product, storeId : number): boolean => {

        if (!product.isActive || product.stock <= 0) {
            return false;
        }

        if (!product.storeIds.includes(storeId)) {
            return false;
        }

        const currentItems = storeCarts[storeId] ?? [];
        const existingItem = currentItems.find( item => item.product.id === product.id);
        if (existingItem && existingItem.quantity >= product.stock) {return false;}

        setStoreCarts(previous => {
            const previousItems = previous[storeId] ?? [];
            const previousItem = previousItems.find(
                item => item.product.id === product.id
            );

            if (previousItem) {
                if (previousItem.quantity >= product.stock) {
                    return previous;
                }

                return {
                    ...previous,
                    [storeId]: previousItems.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item )
                };
            }

            return {
                ...previous,[storeId]: [...previousItems ,{ product, quantity: 1 }]
            };
        });

        return true;
    }, [storeCarts]);

    // حذف محصول از سبد فروشگاه مشخص
    const removeFromStoreCart = useCallback(
        (storeId: number, productId: number) => {
            setStoreCarts(previous => {
                const remainingItems = (previous[storeId] ?? []).filter(
                    item => item.product.id !== productId
                );

                return {
                    ...previous,
                    [storeId]: remainingItems
                };
            });
        },
        []
    );

    // حذف محصول از سبد فروشگاه فعال
    const removeFromCart = useCallback(
        (productId: number) => {
            removeFromStoreCart(activeStoreId, productId);
        },
        [activeStoreId, removeFromStoreCart]
    );

    // افزایش تعداد در سبد فروشگاه فعال
    const increaseQuantity = useCallback((productId: number, storeId : number) => {
        setStoreCarts(previous => ({
            ...previous,
            [storeId]: (previous[storeId] ?? []).map(item =>
                item.product.id === productId &&
                item.quantity < item.product.stock ? { ...item, quantity: item.quantity + 1 } : item )
        }));
    }, []);

    // کاهش تعداد در سبد فروشگاه فعال
    const decreaseQuantity = useCallback((productId: number , storeId : number) => {
        setStoreCarts(previous => {
            const remainingItems = (previous[storeId] ?? [])
                .map(item => item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item ).filter(item => item.quantity > 0);
            return { ...previous,[storeId]: remainingItems};
        });
    }, []);

    // خالی کردن سبد فروشگاه فعال
    const clearCart = useCallback(() => {
        setStoreCarts(previous => ({
            ...previous,
            [activeStoreId]: []
        }));
    }, [activeStoreId]);

    // خالی کردن سبد فروشگاه مشخص
    const clearStoreCart = useCallback((storeId: number) => {
        setStoreCarts(previous => ({
            ...previous,
            [storeId]: []
        }));
    }, []);

    // خالی کردن تمام سبدهای خرید
    const clearAllCarts = useCallback(() => {
        setStoreCarts({});
    }, []);

    const currentStoreTotalItems = useMemo(
        () => getStoreTotalItems(activeStoreId),
        [getStoreTotalItems, activeStoreId]
    );

    const currentStoreTotalPrice = useMemo(
        () => getStoreTotalPrice(activeStoreId),
        [getStoreTotalPrice, activeStoreId]
    );

    const value = useMemo<CartContextType>(() => ({
        carts,
        cartStoreIds,
        items,
        totalItems,
        totalPrice,
        currentStoreTotalItems,
        currentStoreTotalPrice,
        getCartByStore,
        getStoreTotalItems,
        getStoreTotalPrice,
        addToCart,
        removeFromCart,
        removeFromStoreCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        clearStoreCart,
        clearAllCarts
    }), [
        carts,
        cartStoreIds,
        items,
        totalItems,
        totalPrice,
        currentStoreTotalItems,
        currentStoreTotalPrice,
        getCartByStore,
        getStoreTotalItems,
        getStoreTotalPrice,
        addToCart,
        removeFromCart,
        removeFromStoreCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        clearStoreCart,
        clearAllCarts
    ]);

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used inside CartProvider");
    }

    return context;
}
