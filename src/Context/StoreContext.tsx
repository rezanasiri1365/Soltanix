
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
  const [activeStoreId, setActiveStoreId] = useState<number>(
    stores.find(store => store.id === 1 && store.isActive)?.id ?? 1
  );

  return (
    <StoreContext.Provider
      value={{ activeStoreId, setActiveStoreId }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error("useStore must be used within StoreProvider");
  }

  return context;
}
