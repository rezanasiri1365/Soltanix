
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode
} from "react";

import type { Product } from "../data/productTypes";

import { products as defaultProducts } from "../data/products";
import productService from "../services/productService";
import API_CONFIG from "../config/api.config";

const PRODUCTS_CACHE_KEY = "soltanix_products_cache";
const CACHE_VERSION = 1;

export type ProductDataSource =
    | "api"
    | "cache"
    | "default"
    | "none";

interface CachedProducts {
    version: number;
    updatedAt: number;
    products: Product[];
}

interface ProductContextType {
    products: Product[];
    loading: boolean;
    error: string | null;
    dataSource: ProductDataSource;
    reload: () => void;
}

const ProductContext = createContext<
    ProductContextType | undefined
>(undefined);


// بررسی اعتبار یک محصول
function isValidProduct(value: unknown): value is Product {

    if (!value || typeof value !== "object") {
        return false;
    }

    const product = value as Product;

    return (
        typeof product.id === "number" &&
        typeof product.name === "string" &&
        typeof product.slug === "string" &&
        typeof product.category === "string" &&
        typeof product.brand === "string" &&
        typeof product.size === "string" &&
        typeof product.price === "number" &&
        (
            product.oldPrice === null ||
            typeof product.oldPrice === "number"
        ) &&
        typeof product.discountPercent === "number" &&
        typeof product.description === "string" &&
        typeof product.image === "string" &&
        Array.isArray(product.storeIds) &&
        product.storeIds.every(
            id => typeof id === "number"
        ) &&
        Array.isArray(product.tags) &&
        typeof product.rating === "number" &&
        typeof product.stock === "number" &&
        typeof product.isActive === "boolean"
    );
}


// بررسی اعتبار فهرست محصولات
function isValidProductList(
    value: unknown
): value is Product[] {

    return (
        Array.isArray(value) &&
        value.every(isValidProduct)
    );
}


// خواندن اطلاعات از LocalStorage
function getCachedProducts(): Product[] | null {

    try {

        const stored = localStorage.getItem(
            PRODUCTS_CACHE_KEY
        );

        if (!stored) {
            return null;
        }

        const parsed = JSON.parse(stored);

        // پشتیبانی از کش نسخه‌دار
        if (
            parsed &&
            !Array.isArray(parsed) &&
            parsed.version === CACHE_VERSION &&
            isValidProductList(parsed.products)
        ) {
            return parsed.products;
        }

        // پشتیبانی از آرایه مستقیم قدیمی
        if (isValidProductList(parsed)) {
            return parsed;
        }

        return null;

    } catch {

        return null;
    }
}


// ذخیره محصولات در LocalStorage
function saveProductsToCache(
    products: Product[]
): void {

    try {

        const cachedData: CachedProducts = {
            version: CACHE_VERSION,
            updatedAt: Date.now(),
            products
        };

        localStorage.setItem(
            PRODUCTS_CACHE_KEY,
            JSON.stringify(cachedData)
        );

    } catch (error) {

        console.warn(
            "ذخیره محصولات در حافظه محلی انجام نشد:",
            error
        );
    }
}


interface ProductProviderProps {
    children: ReactNode;
}


export function ProductProvider({
    children
}: ProductProviderProps) {

    const offlineMode = API_CONFIG.ALLOW_OFFLINE_MODE;

    const [products, setProducts] = useState<Product[]>([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState<string | null>(null);

    const [dataSource, setDataSource] =
        useState<ProductDataSource>("none");

    const [reloadCounter, setReloadCounter] = useState(0);


    useEffect(() => {

        let isMounted = true;

        async function loadProducts() {

            setLoading(true);
            setError(null);

            try {

                // دریافت محصولات از API
                const apiProducts =
                    await productService.getAll();

                if (!isValidProductList(apiProducts)) {
                    throw new Error(
                        "ساختار اطلاعات دریافتی محصولات معتبر نیست."
                    );
                }

                if (!isMounted) return;

                setProducts(apiProducts);

                saveProductsToCache(apiProducts);

                setDataSource("api");

                setError(null);

            } catch (apiError) {

                if (!isMounted) return;

                const errorMessage =
                    apiError instanceof Error
                        ? apiError.message
                        : "خطا در دریافت اطلاعات محصولات.";

                setError(errorMessage);

                // حالت آفلاین
                if (offlineMode) {

                    const cachedProducts =
                        getCachedProducts();

                    // اولویت اول: اطلاعات کش
                    if (cachedProducts) {

                        setProducts(cachedProducts);

                        setDataSource("cache");

                    } else if (
                        isValidProductList(defaultProducts)
                    ) {

                        // اولویت دوم: اطلاعات محلی
                        setProducts(defaultProducts);

                        setDataSource("default");

                    } else {

                        setProducts([]);

                        setDataSource("none");
                    }

                } else {

                    // حالت آنلاین بدون fallback
                    setProducts([]);

                    setDataSource("none");
                }

            } finally {

                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadProducts();

        return () => {
            isMounted = false;
        };

    }, [offlineMode, reloadCounter]);


    const reload = () => {
        setReloadCounter(previous => previous + 1);
    };


    return (
        <ProductContext.Provider
            value={{
                products,
                loading,
                error,
                dataSource,
                reload
            }}
        >
            {children}
        </ProductContext.Provider>
    );
}


// Hook دسترسی به اطلاعات محصولات
export function useProducts() {

    const context = useContext(ProductContext);

    if (!context) {
        throw new Error(
            "useProducts باید داخل ProductProvider استفاده شود."
        );
    }

    return context;
}
