
import { useEffect, useState } from "react";

import {
    requestUserLocation,
    type UserLocation
} from "../../services/LocationServices";

import { stores } from "../../data/stores";
import { storeSliders } from "../../data/slider";
import { productTags } from "../../data/productTags";

import { useStore } from "../../Context/StoreContext";

import Slider from "../../components/common/Slider/Slider";
import ProductTagSlider from "../../components/product/ProductTagSlider";
import ProductCategories from  "../../components/product/ProductCategories";


import "./HomePage.css";

function HomePages() {

    const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
    const [locationMessage, setLocationMessage] = useState("");

    // فروشگاه فعال از Context
    const { activeStoreId, setActiveStoreId } = useStore();

    useEffect(() => {
        requestUserLocation(
            (latitude, longitude) => {
                const location: UserLocation = {
                    latitude,
                    longitude,
                    address: "",
                    savedAt: new Date().toISOString()
                };

                setUserLocation(location);
                setLocationMessage("موقعیت مکانی دریافت شد.");

                console.log("User Location:", location);
            },
            (message) => {
                setLocationMessage(message);
            }
        );
    }, []);

    // فقط فروشگاه‌های فعال
    const activeStores = stores.filter(
        store => store.isActive
    );

    // اطلاعات فروشگاه انتخاب‌شده
    const selectedStore = stores.find(
        store => store.id === activeStoreId
    );

    // اسلایدر اختصاصی فروشگاه
    const selectedSlider = storeSliders.find(
        slider => slider.storeId === activeStoreId
    );

    // تگ‌های فعال بر اساس ترتیب نمایش
    const activeProductTags = productTags
        .filter(tag => tag.isActive)
        .sort((a, b) => a.order - b.order);

    return (
        <main className="home-page" dir="rtl">

            {/* وضعیت موقعیت مکانی */}
            <div className="location-status">
                {userLocation ? (
                    <span>موقعیت مکانی شما دریافت شد ✓</span>
                ) : (
                    <span>{locationMessage}</span>
                )}
            </div>
            <ProductCategories />
            {/* بنر تخفیف */}
            <section className="discount-banner">
                <div className="discount-banner-content">
                    <h2>جشنواره بزرگ تخفیف‌ها</h2>
                    <p>
                        خرید از فروشگاه‌های منتخب با بهترین قیمت
                    </p>
                </div>
            </section>

            {/* اسلایدر فروشگاه انتخاب‌شده */}
            <section className="home-slider-section">

                <div className="section-header">
                    <h2>
                        {selectedStore ? `پیشنهادهای ${selectedStore.name}` : "پیشنهادهای ویژه"}
                    </h2>
                </div>
                <Slider slides={selectedSlider?.slides ?? []} />
            </section>

            {/* اسلایدر محصولات بر اساس تگ */}
            <section className="home-products-section">
                <div className="section-header">
                    <h2>
                        محصولات {selectedStore?.name ?? ""}
                    </h2>
                    <p>
                        محصولات منتخب فروشگاه را مشاهده کنید
                    </p>
                </div>

                {activeProductTags.map(tag => (
                    <ProductTagSlider
                        key={tag.value}
                        tag={tag}
                        storeId={activeStoreId}
                    />
                ))}

            </section>

            {/* فروشگاه‌های ما - انتهای صفحه */}
            <section className="stores-section">

                <div className="section-header">
                    <h2>فروشگاه‌های ما</h2>
                    <p>
                        فروشگاه موردنظر خود را انتخاب کنید
                    </p>
                </div>

                <div className="stores-list">

                    {activeStores.map(store => (
                        <button
                            key={store.id}
                            type="button"
                            className={`store-card ${
                                activeStoreId === store.id
                                    ? "selected"
                                    : ""
                            }`}
                            onClick={() => setActiveStoreId(store.id)}
                        >

                            <img
                                src={store.logo}
                                alt={store.name}
                                className="store-logo"
                            />

                            <div className="store-info">

                                <h3>{store.name}</h3>

                                <span>
                                    {store.description}
                                </span>

                                <div className="store-meta">
                                    <span>
                                        ⭐ {store.rating}
                                    </span>

                                    <span>
                                        🕒 {store.deliveryTime} دقیقه
                                    </span>
                                </div>

                                {store.tag && (
                                    <small className="store-tag">
                                        {store.tag}
                                    </small>
                                )}

                            </div>

                        </button>
                    ))}

                </div>

            </section>

        </main>
    );
}

export default HomePages;
