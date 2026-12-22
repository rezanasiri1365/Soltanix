
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode
} from "react";

import { stores as defaultStores } from "../data/stores";
import type { Store } from "../data/stores";

import storeService from "../services/storeService";
import API_CONFIG from "../config/api.config";

// --------------------------------------------------
// Constants
// --------------------------------------------------

const STORES_CACHE_KEY = "soltanix_stores_cache";
const ACTIVE_STORE_KEY = "soltanix_active_store";

const CACHE_VERSION = 1;

// --------------------------------------------------
// Types
// --------------------------------------------------

type StoreDataSource = "api" | "cache" | "default" | "none";

interface CachedStores {
    version: number;
    updatedAt: string;
    stores: Store[];
}

interface StoreContextType {
    stores: Store[];
    activeStoreId: number;
    setActiveStoreId: (storeId: number) => void;

    loading: boolean;
    error: string | null;
    dataSource: StoreDataSource;
}

interface InitialStoreState {
    stores: Store[];
    activeStoreId: number;
    dataSource: StoreDataSource;
}

// --------------------------------------------------
// Context
// --------------------------------------------------

const StoreContext = createContext<StoreContextType | undefined>(
    undefined
);

// --------------------------------------------------
// Store Validation
// --------------------------------------------------

function isValidStore(value: unknown): value is Store {

    if (
        typeof value !== "object" ||
        value === null
    ) {
        return false;
    }

    const store = value as Record<string, unknown>;

    return (
        typeof store.id === "number" &&
        Number.isFinite(store.id) &&

        typeof store.name === "string" &&
        typeof store.slug === "string" &&
        typeof store.description === "string" &&

        typeof store.rating === "number" &&
        typeof store.deliveryTime === "number" &&

        typeof store.logo === "string" &&
        typeof store.isActive === "boolean" &&

        (
            store.type === "main" ||
            store.type === "branch" ||
            store.type === "specialty"
        ) &&

        (
            store.parentId === undefined ||
            store.parentId === null ||
            typeof store.parentId === "number"
        )
    );
}

function isValidStoreList(value: unknown): value is Store[] {

    if (!Array.isArray(value)) {
        return false;
    }

    return value.every(isValidStore);
}

// --------------------------------------------------
// Local Storage Helpers
// --------------------------------------------------

function getLocalStorageItem(key: string): string | null {

    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

// خواندن Cache فروشگاه‌ها
function getCachedStores(): CachedStores | null {

    try {

        const cached = getLocalStorageItem(STORES_CACHE_KEY);

        if (!cached) {
            return null;
        }

        const parsed: unknown = JSON.parse(cached);

        // پشتیبانی از Cache نسخه قدیمی که آرایه مستقیم بود
        if (Array.isArray(parsed)) {

            if (!isValidStoreList(parsed)) {
                return null;
            }

            return {
                version: CACHE_VERSION,
                updatedAt: "",
                stores: parsed
            };
        }

        if (
            typeof parsed !== "object" ||
            parsed === null
        ) {
            return null;
        }

        const cache = parsed as Record<string, unknown>;

        if (
            cache.version !== CACHE_VERSION ||
            !isValidStoreList(cache.stores)
        ) {
            return null;
        }

        return {
            version: CACHE_VERSION,
            updatedAt:
                typeof cache.updatedAt === "string"
                    ? cache.updatedAt
                    : "",
            stores: cache.stores
        };

    } catch {

        return null;
    }
}

// ذخیره Cache فروشگاه‌ها
function saveStoresToCache(stores: Store[]): void {

    try {

        const cache: CachedStores = {
            version: CACHE_VERSION,
            updatedAt: new Date().toISOString(),
            stores
        };

        localStorage.setItem(
            STORES_CACHE_KEY,
            JSON.stringify(cache)
        );

    } catch (error) {

        console.warn(
            "Could not save stores cache:",
            error
        );
    }
}

// --------------------------------------------------
// Active Store Helpers
// --------------------------------------------------

function getSavedActiveStoreId(): number | null {

    const savedId = getLocalStorageItem(ACTIVE_STORE_KEY);

    if (!savedId) {
        return null;
    }

    const parsedId = Number(savedId);

    return Number.isInteger(parsedId) && parsedId > 0
        ? parsedId
        : null;
}

// انتخاب فروشگاه معتبر
function getValidActiveStoreId(
    storeList: Store[],
    preferredId?: number
): number {

    if (storeList.length === 0) {
        return 0;
    }

    const activeStores = storeList.filter(
        store => store.isActive
    );

    const preferredStore = activeStores.find(
        store => store.id === preferredId
    );

    if (preferredStore) {
        return preferredStore.id;
    }

    const savedId = getSavedActiveStoreId();

    const savedStore = activeStores.find(
        store => store.id === savedId
    );

    if (savedStore) {
        return savedStore.id;
    }

    const mainStore = activeStores.find(
        store => store.type === "main"
    );

    return (
        mainStore?.id ??
        activeStores[0]?.id ??
        0
    );
}

// --------------------------------------------------
// Initial State
// --------------------------------------------------

function getInitialStoreState(
    offlineMode: boolean
): InitialStoreState {

    if (!offlineMode) {

        return {
            stores: [],
            activeStoreId: 0,
            dataSource: "none"
        };
    }

    const cached = getCachedStores();

    if (cached) {

        return {
            stores: cached.stores,
            activeStoreId: getValidActiveStoreId(
                cached.stores
            ),
            dataSource: "cache"
        };
    }

    return {
        stores: defaultStores,
        activeStoreId: getValidActiveStoreId(
            defaultStores
        ),
        dataSource: "default"
    };
}

// --------------------------------------------------
// Store Provider
// --------------------------------------------------

export function StoreProvider({
    children
}: {
    children: ReactNode;
}) {

    const offlineMode = API_CONFIG.ALLOW_OFFLINE_MODE;

    // مقداردهی اولیه فقط یک بار انجام می‌شود
    const [initialState] = useState(
        () => getInitialStoreState(offlineMode)
    );

    const [stores, setStores] = useState<Store[]>(
        initialState.stores
    );

    const [activeStoreId, setActiveStoreIdState] =
        useState<number>(initialState.activeStoreId);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState<string | null>(null);

    const [dataSource, setDataSource] =
        useState<StoreDataSource>(initialState.dataSource);

    // --------------------------------------------------
    // Load Stores From API
    // --------------------------------------------------

    useEffect(() => {

        let isMounted = true;

        async function loadStores() {

            setLoading(true);
            setError(null);

            try {

                // دریافت فروشگاه‌ها از Backend
                const apiStores = await storeService.getAll();

                // اعتبارسنجی اطلاعات دریافتی
                if (!isValidStoreList(apiStores)) {

                    throw new Error(
                        "ساختار اطلاعات دریافتی فروشگاه‌ها معتبر نیست."
                    );
                }

                if (!isMounted) {
                    return;
                }

                // API منبع اصلی اطلاعات است
                setStores(apiStores);

                // ذخیره اطلاعات برای استفاده آفلاین
                saveStoresToCache(apiStores);

                setDataSource("api");

                // حفظ فروشگاه انتخاب‌شده در صورت فعال بودن
                setActiveStoreIdState(currentId => {

                    return getValidActiveStoreId(
                        apiStores,
                        currentId
                    );
                });

            } catch (err) {

                if (!isMounted) {
                    return;
                }

                console.error(
                    "Loading stores failed:",
                    err
                );

                setError(
                    err instanceof Error
                        ? err.message
                        : "خطا در دریافت اطلاعات فروشگاه‌ها"
                );

                // --------------------------------------
                // Offline Mode Enabled
                // --------------------------------------

                if (offlineMode) {

                    const cached = getCachedStores();

                    const fallbackStores = cached
                        ? cached.stores
                        : defaultStores;

                    setStores(fallbackStores);

                    setDataSource(
                        cached ? "cache" : "default"
                    );

                    setActiveStoreIdState(currentId => {

                        return getValidActiveStoreId(
                            fallbackStores,
                            currentId
                        );
                    });

                }

                // --------------------------------------
                // Offline Mode Disabled
                // --------------------------------------

                else {

                    setStores([]);

                    setActiveStoreIdState(0);

                    setDataSource("none");
                }

            } finally {

                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadStores();

        return () => {
            isMounted = false;
        };

    }, [offlineMode]);

    // --------------------------------------------------
    // Persist Active Store
    // --------------------------------------------------

    useEffect(() => {

        if (activeStoreId === 0) {
            return;
        }

        const selectedStore = stores.find(
            store =>
                store.id === activeStoreId &&
                store.isActive
        );

        if (!selectedStore) {
            return;
        }

        try {

            localStorage.setItem(
                ACTIVE_STORE_KEY,
                String(activeStoreId)
            );

        } catch (error) {

            console.warn(
                "Could not save active store:",
                error
            );
        }

    }, [activeStoreId, stores]);

    // --------------------------------------------------
    // Change Active Store
    // --------------------------------------------------

    const setActiveStoreId = (storeId: number) => {

        const selectedStore = stores.find(
            store =>
                store.id === storeId &&
                store.isActive
        );

        if (!selectedStore) {
            return;
        }

        setActiveStoreIdState(storeId);
    };

    // --------------------------------------------------
    // Provider
    // --------------------------------------------------

    return (
        <StoreContext.Provider
            value={{
                stores,
                activeStoreId,
                setActiveStoreId,
                loading,
                error,
                dataSource
            }}
        >
            {children}
        </StoreContext.Provider>
    );
}

// --------------------------------------------------
// Custom Hook
// --------------------------------------------------

export function useStore() {

    const context = useContext(StoreContext);

    if (!context) {

        throw new Error(
            "useStore must be used within StoreProvider"
        );
    }

    return context;
}
