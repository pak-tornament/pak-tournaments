import { useAppStore } from "@/store/useAppStore";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useEffect } from "react";

export function useAuth() {
  const { identity, loginStatus, login, clear, isAuthenticated } =
    useInternetIdentity();
  const { setIsAuthenticated, setIsLoadingUser, reset } = useAppStore();

  const isLoading =
    loginStatus === "initializing" || loginStatus === "logging-in";

  useEffect(() => {
    setIsLoadingUser(isLoading);
    setIsAuthenticated(isAuthenticated);
    if (!isAuthenticated && loginStatus === "idle") {
      reset();
    }
  }, [
    isAuthenticated,
    isLoading,
    loginStatus,
    setIsAuthenticated,
    setIsLoadingUser,
    reset,
  ]);

  return {
    identity,
    loginStatus,
    isAuthenticated,
    isLoading,
    login,
    logout: clear,
    principal: identity?.getPrincipal(),
  };
}
