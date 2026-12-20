
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { stores } from "../../../data/stores";
import { useStore } from "../../../Context/StoreContext";

import "./StoreNavigation.css";

export default function StoreNavigation() {
    const navigate = useNavigate();

    const { activeStoreId, setActiveStoreId } = useStore();

    const [showOtherStores, setShowOtherStores] = useState(false);

    // فروشگاه اصلی
    const mainStore = stores.find(
        store => store.id === 1 && store.isActive
    );

    // سایر فروشگاه‌های فعال
    const otherStores = stores.filter(
        store => store.isActive && store.id !== 1
    );

    // وضعیت انتخاب فروشگاه‌های دیگر
    const isOtherStoreActive = activeStoreId !== 1;

    // انتخاب فروشگاه اصلی
    const handleMainStore = () => {
        if (!mainStore) return;

        setActiveStoreId(mainStore.id);

        setShowOtherStores(false);

        navigate(`/store/${mainStore.id}`);
    };

    // نمایش سایر فروشگاه‌ها
    const handleOtherStores = () => {
        setShowOtherStores(true);
    };

    // انتخاب فروشگاه دیگر
    const handleStoreSelect = (storeId: number) => {
        const selectedStore = stores.find(
            store => store.id === storeId && store.isActive
        );

        if (!selectedStore) return;

        setActiveStoreId(selectedStore.id);

        setShowOtherStores(true);

        navigate(`/store/${selectedStore.id}`);
    };

    const showSubTabs = showOtherStores || isOtherStoreActive;

    return (
        <section className="store-navigation" dir="rtl">
            <div className="container">

                {/* سطح اول: تب‌های اصلی */}
                <div className="store-main-tabs" role="tablist">

                    <button
                        type="button"
                        role="tab"
                        aria-selected={!showSubTabs}
                        className={`store-main-tab ${
                            !showSubTabs ? "active" : ""
                        }`}
                        onClick={handleMainStore}
                    >
                        <span className="store-main-tab-icon">⌂</span>

                        <span>فروشگاه سلطانی</span>

                        {!showSubTabs && (
                            <span className="store-tab-indicator" />
                        )}
                    </button>

                    <button
                        type="button"
                        role="tab"
                        aria-selected={showSubTabs}
                        aria-controls="other-stores-tabs"
                        className={`store-main-tab ${
                            showSubTabs ? "active" : ""
                        }`}
                        onClick={handleOtherStores}
                    >
                        <span className="store-main-tab-icon">▦</span>

                        <span>سایر فروشگاه‌ها</span>

                        <span className="store-main-tab-count">
                            {otherStores.length}
                        </span>

                        {showSubTabs && (
                            <span className="store-tab-indicator" />
                        )}
                    </button>

                </div>

                {/* سطح دوم: زیرتب فروشگاه‌ها */}
                {showSubTabs && (
                    <div
                        id="other-stores-tabs"
                        className="store-sub-tabs-wrapper"
                    >
                        <div
                            className="store-sub-tabs"
                            role="tablist"
                            aria-label="انتخاب فروشگاه"
                        >
                            {otherStores.map(store => (
                                <button
                                    key={store.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={
                                        activeStoreId === store.id
                                    }
                                    className={`store-sub-tab ${
                                        activeStoreId === store.id
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        handleStoreSelect(store.id)
                                    }
                                >
                                    <span className="store-sub-tab-name">
                                        {store.name}
                                    </span>

                                    {activeStoreId === store.id && (
                                        <span className="store-sub-tab-check">
                                            ✓
                                        </span>
                                    )}
                                </button>
                            ))}

                            {otherStores.length === 0 && (
                                <div className="store-sub-tabs-empty">
                                    فروشگاه دیگری برای نمایش وجود ندارد.
                                </div>
                            )}
                        </div>
                    </div>
                )}

            </div>
        </section>
    );
}
