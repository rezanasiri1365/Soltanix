
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

export interface CustomerAddress {
    province: string;
    city: string;
    description: string;
    postalCode: string;
    latitude: number | null;
    longitude: number | null;
}

export interface CustomerProfile {
    firstName: string;
    lastName: string;
    address: CustomerAddress;
}

interface AuthContextType {
    mobile: string | null;
    profile: CustomerProfile | null;
    isAuthenticated: boolean;
    isProfileCompleted: boolean;
    login: (mobile: string) => boolean;
    completeProfile: (profile: CustomerProfile) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "soltanix_customer";

interface StoredCustomer {
    mobile: string;
    profile: CustomerProfile | null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [customer, setCustomer] = useState<StoredCustomer | null>(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) as StoredCustomer : null;
        } catch {
            return null;
        }
    });

    useEffect(() => {
        if (customer) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(customer));
        } else {
            localStorage.removeItem(STORAGE_KEY);
        }
    }, [customer]);

    const login = (mobile: string): boolean => {
    const existingCustomer =
        customer?.mobile === mobile ? customer : null;

    const updatedCustomer: StoredCustomer =
        existingCustomer ?? {
            mobile,
            profile: null,
        };

    setCustomer(updatedCustomer);

    return !!updatedCustomer.profile;
};
    const completeProfile = (profile: CustomerProfile) => {
        setCustomer(current => {
            if (!current) return current;

            return {
                ...current,
                profile,
            };
        });
    };

    const logout = () => {
        setCustomer(null);
    };

    return (
        <AuthContext.Provider
            value={{
                mobile: customer?.mobile ?? null,
                profile: customer?.profile ?? null,
                isAuthenticated: !!customer,
                isProfileCompleted: !!customer?.profile,
                login,
                completeProfile,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}
