const API_CONFIG = {
    BASE_URL: import.meta.env.VITE_API_BASE_URL || "",
    TIMEOUT: 15000,

    // آیا در صورت قطع Backend از اطلاعات محلی استفاده شود؟
    ALLOW_OFFLINE_MODE:
        import.meta.env.VITE_ALLOW_OFFLINE_MODE === "true",
};

export default API_CONFIG;