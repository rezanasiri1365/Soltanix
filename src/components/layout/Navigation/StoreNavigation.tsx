
import { useState } from "react";

import { stores } from "../../../data/stores";
import { useStore } from "../../../Context/StoreContext";

import "./StoreNavigation.css";

export default function StoreNavigation() {

    const { activeStoreId, setActiveStoreId } = useStore();

    const [showOtherStores, setShowOtherStores] = useState(false);

    // فروشگاه اصلی
    const mainStore = stores.find(store => store.id === 1);

    // سایر فروشگاه‌های فعال
    const otherStores = stores.filter(
        store => store.isActive && store.id !== 1
    );

    // آیا یکی از فروشگاه‌های دیگر فعال است؟
    const isOtherStoreActive = activeStoreId !== 1;

    // انتخاب فروشگاه سلطانی
    const handleMainStore = () => {
        if (mainStore) {
            setActiveStoreId(mainStore.id);
        }

        setShowOtherStores(false);
    };

    // نمایش تب‌های سایر فروشگاه‌ها
    const handleOtherStores = () => {
        setShowOtherStores(true);
    };

    // انتخاب فروشگاه دیگر
    const handleStoreSelect = (storeId: number) => {
        setActiveStoreId(storeId);
        setShowOtherStores(true);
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

                {/* سطح دوم: زیرتب‌های فروشگاه‌ها */}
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
