
import apiClient from "./apiClient";
import API_ENDPOINTS from "../config/api.endpoints";
import type { Product } from "../data/productTypes";

const productService = {

    getAll: (): Promise<Product[]> => {
        return apiClient.get<Product[]>(
            API_ENDPOINTS.PRODUCTS.GET_ALL
        );
    },

    getById: (id: number): Promise<Product> => {
        return apiClient.get<Product>(
            API_ENDPOINTS.PRODUCTS.GET_BY_ID(id)
        );
    },

    getByStore: (storeId: number): Promise<Product[]> => {
        return apiClient.get<Product[]>(
            API_ENDPOINTS.PRODUCTS.GET_BY_STORE(storeId)
        );
    },

};

export default productService;
