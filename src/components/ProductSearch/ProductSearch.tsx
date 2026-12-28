
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";

import type { Product } from "../../data/productTypes";
import { useStore } from "../../Context/StoreContext";
import { useProducts } from "../../Context/ProductContext";

import "./ProductSearch.css";

type ProductSearchProps =
    | {
        scope: "all";
        storeId?: never;
    }
    | {
        scope: "store";
        storeId: number;
    };

interface SearchResult {
    product: Product;
    storeId: number;
    storeName: string;
}

function normalizeText(value: string): string {
    return value
        .toLowerCase()
        .replace(/ي/g, "ی")
        .replace(/ك/g, "ک")
        .replace(/[۰-۹]/g, digit =>
            String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
        )
        .replace(/[٠-٩]/g, digit =>
            String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))
        )
        .replace(/\s+/g, " ")
        .trim();
}

function getImageUrl(image: string): string {
    if (
        image.startsWith("http://") ||
        image.startsWith("https://") ||
        image.startsWith("data:")
    ) {
        return image;
    }

    const baseUrl = import.meta.env.BASE_URL;

    return `${baseUrl}${image.replace(/^\/+/, "")}`;
}

function ProductSearch(props: ProductSearchProps) {
    const navigate = useNavigate();

    const { stores, setActiveStoreId } = useStore();
    const { products, loading } = useProducts();
    const [query, setQuery] = useState("");
    const [isFocused, setIsFocused] = useState(false);

    const normalizedQuery = normalizeText(query);

    const results = useMemo(() => {
        if (!normalizedQuery) {
            return [];
        }

        if (loading && products.length === 0) {
            return [];
        }

        const activeStores = stores.filter(store => store.isActive);

        const searchResults: SearchResult[] = [];

        products.forEach(product => {
            if (!product.isActive) {
                return;
            }

            const productStores = activeStores.filter(store =>
                product.storeIds.includes(store.id)
            );

            const availableStores =
                props.scope === "store"
                    ? productStores.filter(
                        store => store.id === props.storeId
                    )
                    : productStores;

            availableStores.forEach(store => {
                const searchableText = normalizeText([
                    product.name,
                    product.brand,
                    product.category,
                    product.description,
                    product.size,
                    store.name,
                    ...(product.tags ?? [])
                ].join(" "));

                if (!searchableText.includes(normalizedQuery)) {
                    return;
                }

                searchResults.push({
                    product,
                    storeId: store.id,
                    storeName: store.name
                });
            });
        });

        return searchResults.slice(0, 8);

    }, [
        normalizedQuery,
        products,
        stores,
        loading,
        props.scope,
        props.scope === "store" ? props.storeId : null
    ]);

    const handleSelectProduct = (result: SearchResult) => {
        setActiveStoreId(result.storeId);

        setQuery("");
        setIsFocused(false);

        navigate(`/product/${result.product.id}`);
    };

    const showResults =
        isFocused && normalizedQuery.length > 0;

    return (
        <div
            className={`product-search ${
                props.scope === "all"
                    ? "product-search-global"
                    : "product-search-store"
            }`}
            dir="rtl"
        >
            <div className="product-search-input-wrapper">

                <Search
                    className="product-search-icon"
                    size={20}
                />

                <input
                    type="text"
                    value={query}
                    placeholder={
                        props.scope === "all"
                            ? "جست‌وجوی محصول، برند یا فروشگاه..."
                            : "جست‌وجو در محصولات این فروشگاه..."
                    }
                    onChange={event =>
                        setQuery(event.target.value)
                    }
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => {
                        window.setTimeout(() => {
                            setIsFocused(false);
                        }, 150);
                    }}
                    onKeyDown={event => {
                        if (event.key === "Escape") {
                            setQuery("");
                            setIsFocused(false);
                        }

                        if (
                            event.key === "Enter" &&
                            results.length > 0
                        ) {
                            handleSelectProduct(results[0]);
                        }
                    }}
                />

                {query && (
                    <button
                        type="button"
                        className="product-search-clear"
                        onClick={() => setQuery("")}
                        aria-label="پاک کردن جستجو"
                    >
                        <X size={17} />
                    </button>
                )}

                <button
                    type="button"
                    className="product-search-submit"
                    aria-label="جستجو"
                    onClick={() => {
                        setIsFocused(true);

                        if (results.length > 0) {
                            handleSelectProduct(results[0]);
                        }
                    }}
                >
                    <Search size={19} />
                </button>

            </div>

            {showResults && (
                <div className="product-search-results">

                    <div className="product-search-results-title">
                        {loading && products.length === 0
                            ? "در حال دریافت محصولات..."
                            : results.length > 0
                                ? `${results.length.toLocaleString("fa-IR")} پیشنهاد`
                                : "نتیجه‌ای پیدا نشد"
                        }

                        {props.scope === "all" &&
                            results.length > 0 &&
                            " از فروشگاه‌های مختلف"}
                    </div>

                    {!loading && results.length === 0 && (
                        <div className="product-search-empty">
                            محصولی با این مشخصات پیدا نشد.
                        </div>
                    )}

                    {results.map((result, index) => (
                        <button
                            type="button"
                            className="product-search-result"
                            key={`${result.product.id}-${result.storeId}-${index}`}
                            onMouseDown={event =>
                                event.preventDefault()
                            }
                            onClick={() =>
                                handleSelectProduct(result)
                            }
                        >
                            <img
                                src={getImageUrl(result.product.image)}
                                alt={result.product.name}
                                className="product-search-result-image"
                            />

                            <div className="product-search-result-info">

                                <span className="product-search-result-name">
                                    {result.product.name}
                                </span>

                                <span className="product-search-result-meta">
                                    {result.product.brand}
                                    {result.product.size
                                        ? ` - ${result.product.size}`
                                        : ""}
                                </span>

                                {props.scope === "all" && (
                                    <span className="product-search-result-store">
                                        {result.storeName}
                                    </span>
                                )}

                                <strong className="product-search-result-price">
                                    {result.product.price.toLocaleString("fa-IR")}
                                    {" "}تومان
                                </strong>

                            </div>
                        </button>
                    ))}

                </div>
            )}

        </div>
    );
}

export default ProductSearch;
