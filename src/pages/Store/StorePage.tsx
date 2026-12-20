
import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { products } from "../../data/products";
import { useStore } from "../../Context/StoreContext";
import ProductCard from "../../components/product/ProductCard";

import "./StorePage.css";

function StorePage() {
    const { storeId: storeIdParam } = useParams();
    const { activeStoreId, setActiveStoreId } = useStore();

    const storeId = Number(storeIdParam);

    useEffect(() => {
        if (
            Number.isInteger(storeId) &&
            storeId > 0 &&
            activeStoreId !== storeId
        ) {
            setActiveStoreId(storeId);
        }
    }, [storeId, activeStoreId, setActiveStoreId]);
    const storeProducts = products.filter(product => product.storeIds.includes(storeId) && product.isActive);

    if (!Number.isInteger(storeId) || storeId <= 0) {
        return <div className="page-container">شناسه فروشگاه معتبر نیست.</div>;
    }

    return (
        <div className="page-container store-page" dir="rtl">

            <div className="page-section">
                <h1 className="page-title">
                    محصولات فروشگاه شماره {storeId}
                </h1>

                <p className="page-description">
                    محصولات موجود در این فروشگاه
                </p>
            </div>

            {storeProducts.length === 0 ? (
                <div className="store-placeholder">
                    محصولی برای این فروشگاه ثبت نشده است.
                </div>
            ) : (
                <div className="products-grid">
                    {storeProducts.map(product => (
                        <ProductCard key={product.id} product={product} storeId={storeId} />
                    ))}
                </div>
            )}

        </div>
    );
}

export default StorePage;
