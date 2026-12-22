import apiClient from "./apiClient";
import API_ENDPOINTS from "../config/api.endpoints";
import type { Store } from "../data/stores";

const storeService = {

    getAll: (): Promise<Store[]> => {
        return apiClient.get<Store[]>(
            API_ENDPOINTS.STORES.GET_ALL
        );
    },

    getById: (id: number): Promise<Store> => {
        return apiClient.get<Store>(
            API_ENDPOINTS.STORES.GET_BY_ID(id)
        );
    },

};

export default storeService;