
import {
  createContext,
  useContext,
  useState,
  type ReactNode
} from "react";

import { stores } from "../data/stores";

interface StoreContextType {
  activeStoreId: number;
  setActiveStoreId: (storeId: number) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(
  undefined
);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [activeStoreId, setActiveStoreId] = useState<number>(1);

  const availableStore = stores.some(
    store => store.id === activeStoreId && store.isActive
  );

  const changeStore = (storeId: number) => {
    const selectedStore = stores.find(
      store => store.id === storeId && store.isActive
    );

    if (selectedStore) {
      setActiveStoreId(storeId);
    }
  };

  return (
    <StoreContext.Provider
      value={{
        activeStoreId,
        setActiveStoreId: changeStore
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error("useStore must be used inside StoreProvider");
  }

  return context;
}
