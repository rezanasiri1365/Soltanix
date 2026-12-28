import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { products } from "../../data/products";
import { stores } from "../../data/stores";
import { useStore } from "../../Context/StoreContext";
import ProductCard from "../../components/product/ProductCard";
import "./StorePage.css";

function StorePage() {
    const { storeId: storeIdParam } = useParams();
    const { activeStoreId, setActiveStoreId } = useStore();
    const [failedBannerUrl, setFailedBannerUrl] = useState<string | null>(null);

    const storeId = Number(storeIdParam);

    const store = stores.find(
        item => item.id === storeId && item.isActive
    );

    const bannerUrl = store?.banner
        ? `${import.meta.env.BASE_URL}${store.banner.replace(/^\/+/, "")}`
        : null;

    useEffect(() => {
        if (store && activeStoreId !== store.id) {
            setActiveStoreId(store.id);
        }
    }, [store, activeStoreId, setActiveStoreId]);

    if (!Number.isInteger(storeId) || storeId <= 0 || !store) {
        return (
            <div className="page-container" dir="rtl">
                فروشگاه موردنظر پیدا نشد.
            </div>
        );
    }

    const storeProducts = products.filter(
        product =>
            product.storeIds.includes(storeId) && product.isActive
    );

    return (
        <div className="page-container store-page" dir="rtl">
            {bannerUrl && failedBannerUrl !== bannerUrl ? (
                <div className="store-banner">
                    <img
                        src={bannerUrl}
                        alt={`بنر ${store.name}`}
                        onError={() => setFailedBannerUrl(bannerUrl)}
                    />
                </div>
            ) : (
                <div className="page-section">
                    <h1 className="page-title">
                        {store.name}
                    </h1>

                    <p className="page-description">
                        محصولات موجود در این فروشگاه
                    </p>
                </div>
            )}
          

            {storeProducts.length === 0 ? (
                <div className="store-placeholder">
                    محصولی برای این فروشگاه ثبت نشده است.
                </div>
            ) : (
                <div className="products-grid">
                    {storeProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            storeId={storeId}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default StorePage;