import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  DEMO_ACCOUNTS,
  INITIAL_CHECKS,
  INITIAL_REPORTS,
  PRODUCTS,
  authenticate,
  type Account,
  type Check,
  type Product,
  type Report,
  type ReportState,
  type Role,
} from "./kosmetik";

const SESSION_KEY = "kosmetikcheck-user";

type Store = {
  ready: boolean;
  user: Account | null;
  login: (email: string, password: string, role: Role) => boolean;
  logout: () => void;
  products: Product[];
  addProduct: (product: Omit<Product, "id">) => void;
  removeProduct: (id: string) => void;
  checks: Check[];
  recordCheck: (query: string, productId: string | null) => void;
  reports: Report[];
  addReport: (productName: string, note: string) => void;
  setReportState: (id: string, state: ReportState) => void;
};

const StoreContext = createContext<Store | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<Account | null>(null);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [checks, setChecks] = useState<Check[]>(INITIAL_CHECKS);
  const [reports, setReports] = useState<Report[]>(INITIAL_REPORTS);

  useEffect(() => {
    const id = window.localStorage.getItem(SESSION_KEY);
    setUser(DEMO_ACCOUNTS.find((a) => a.id === id) ?? null);
    setReady(true);
  }, []);

  const login = useCallback((email: string, password: string, role: Role) => {
    const account = authenticate(email, password, role);
    if (!account) return false;
    window.localStorage.setItem(SESSION_KEY, account.id);
    setUser(account);
    return true;
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  const value = useMemo<Store>(
    () => ({
      ready,
      user,
      login,
      logout,
      products,
      addProduct: (product) => setProducts((list) => [{ ...product, id: crypto.randomUUID() }, ...list]),
      removeProduct: (id) => setProducts((list) => list.filter((p) => p.id !== id)),
      checks,
      recordCheck: (query, productId) => {
        if (!user) return;
        setChecks((list) => [
          { id: crypto.randomUUID(), query, productId, userEmail: user.email, userName: user.name, date: new Date().toISOString() },
          ...list,
        ]);
      },
      reports,
      addReport: (productName, note) => {
        if (!user) return;
        setReports((list) => [
          { id: crypto.randomUUID(), productName, note, userEmail: user.email, userName: user.name, date: new Date().toISOString(), state: "baru" },
          ...list,
        ]);
      },
      setReportState: (id, state) => setReports((list) => list.map((r) => (r.id === id ? { ...r, state } : r))),
    }),
    [ready, user, login, logout, products, checks, reports],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useAppStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useAppStore harus dipakai di dalam AppStoreProvider");
  return store;
}
