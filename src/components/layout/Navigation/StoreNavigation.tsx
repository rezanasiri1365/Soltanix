
import { useState } from "react";
import "./StoreNavigation.css";

const otherStores = [
    { id: 2, name: "هایپرمارکت ایرانیان" },
    { id: 3, name: "سوپرمارکت بهار" },
    { id: 4, name: "خواربارفروشی گلستان" },
];

export default function StoreNavigation() {
    const [activeTab, setActiveTab] = useState<"soltani" | "other">("soltani");

    return (
        <section className="store-navigation" dir="rtl">
            <div className="container">

                <div className="store-tabs">

                    <button
                        className={`store-tab ${activeTab === "soltani" ? "active" : ""}`}
                        onClick={() => setActiveTab("soltani")}
                    >
                        <span className="store-tab-icon">🏪</span>
                        فروشگاه سلطانی
                    </button>

                    <button
                        className={`store-tab ${activeTab === "other" ? "active" : ""}`}
                        onClick={() => setActiveTab("other")}
                    >
                        <span className="store-tab-icon">🏬</span>
                        فروشگاه‌های دیگر
                    </button>

                </div>

                {activeTab === "other" && (
                    <div className="other-stores">
                        {otherStores.map(store => (
                            <button
                                key={store.id}
                                className="other-store-item"
                                onClick={() => {
                                    console.log("Selected store:", store.id);
                                }}
                            >
                                <span>🏪</span>
                                {store.name}
                            </button>
                        ))}
                    </div>
                )}

            </div>
        </section>
    );
}
