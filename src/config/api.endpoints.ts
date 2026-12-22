const API_ENDPOINTS = {
    STORES: {
        GET_ALL: "/stores",
        GET_BY_ID: (id: number) => `/stores/${id}`,
    },

    AUTH: {
        LOGIN: "/auth/login",
        VERIFY_OTP: "/auth/verify-otp",
        COMPLETE_PROFILE: "/auth/complete-profile",
    },

    PRODUCTS: {
        GET_ALL: "/products",
        GET_BY_ID: (id: number) => `/products/${id}`,
        GET_BY_STORE: (storeId: number) =>
            `/stores/${storeId}/products`,
    },
};

export default API_ENDPOINTS;