"use client";

import type { Dispatch, ReactNode, SetStateAction } from "react";
import { createContext, useContext, useState } from "react";

export interface AuthState {
  loadingProvider: string | null;
  setLoadingProvider: Dispatch<SetStateAction<string | null>>;
}

export const AuthStateContext = createContext<AuthState | null>(null);

export default function AuthStateProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [loadingProvider, setLoadingProvider] =
    useState<AuthState["loadingProvider"]>(null);

  return (
    <AuthStateContext.Provider value={{ loadingProvider, setLoadingProvider }}>
      {children}
    </AuthStateContext.Provider>
  );
}

export const useAuthState = () => {
  const context = useContext(AuthStateContext);
  if (!context) {
    throw new Error("useAuthState must use inside AuthStateProvider");
  }
  return context;
};
