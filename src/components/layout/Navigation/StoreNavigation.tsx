
import { useNavigate } from "react-router-dom";

import { useStore } from "../../../Context/StoreContext";

import "./StoreNavigation.css";

export default function StoreNavigation() {

    const navigate = useNavigate();

    const {
        stores,
        activeStoreId,
        setActiveStoreId,
        loading,
        dataSource
    } = useStore();

    // فقط فروشگاه‌های فعال
    const activeStores = stores.filter(
        store => store.isActive
    );

    // انتخاب فروشگاه
    const handleStoreSelect = (storeId: number) => {

        const selectedStore = activeStores.find(
            store => store.id === storeId
        );

        if (!selectedStore) return;

        setActiveStoreId(selectedStore.id);

        navigate(`/store/${selectedStore.id}`);
    };

    // وضعیت بارگذاری
    if (loading && stores.length === 0) {

        return (
            <section
                className="store-navigation"
                dir="rtl"
            >
                <div className="container">
                    <div className="store-navigation-loading">
                        در حال دریافت فهرست فروشگاه‌ها...
                    </div>
                </div>
            </section>
        );
    }

    // هیچ فروشگاهی موجود نیست
    if (activeStores.length === 0) {

        return (
            <section
                className="store-navigation"
                dir="rtl"
            >
                <div className="container">
                    <div className="store-navigation-empty">
                        {dataSource === "none"
                            ? "در حال حاضر امکان دریافت اطلاعات فروشگاه‌ها وجود ندارد."
                            : "فروشگاه فعالی برای نمایش وجود ندارد."}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section
            className="store-navigation"
            dir="rtl"
        >
            <div className="container">

                <div
                    className="store-navigation-list"
                    role="tablist"
                    aria-label="انتخاب فروشگاه"
                >

                    {activeStores.map(store => {

                        const isActive =
                            activeStoreId === store.id;

                        return (
                            <button
                                key={store.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                className={`store-navigation-item ${
                                    isActive ? "active" : ""
                                }`}
                                onClick={() =>
                                    handleStoreSelect(store.id)
                                }
                            >

                                <span className="store-navigation-logo">
                                    <img
                                        src={store.logo}
                                        alt={store.name}
                                        loading="lazy"
                                    />
                                </span>

                                <span className="store-navigation-info">

                                    <span className="store-navigation-name">
                                        {store.name}
                                    </span>

                                    <span className="store-navigation-type">
                                        {store.type === "main" && "فروشگاه اصلی"}

                                        {store.type === "branch" && "شعبه"}

                                        {store.type === "specialty" && "فروشگاه تخصصی"}
                                    </span>

                                </span>

                                {isActive && (
                                    <span
                                        className="store-navigation-indicator"
                                    />
                                )}

                            </button>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}
