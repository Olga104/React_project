import { useState } from "react";

export const useRefresh = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const startRefresh = async (refreshCallback: () => Promise<void> | void) => {
    setIsRefreshing(true);
    try {
      await refreshCallback();
      setTimeout(() => setIsRefreshing(false), 300);
    } catch (error) {
      setIsRefreshing(false);
    }
  };

  return {
    isRefreshing,
    startRefresh,
  };
};