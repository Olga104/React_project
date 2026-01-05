import { useState } from "react";

export const useAuthModal = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authCallback, setAuthCallback] = useState<(() => void) | null>(null);

  const handleLoginSuccess = () => {
    setShowAuthModal(false);
    if (authCallback) {
      authCallback();
      setAuthCallback(null);
    }
  };

  const openAuthModal = (callback?: () => void) => {
    if (callback) {
      setAuthCallback(() => callback);
    }
    setShowAuthModal(true);
  };

  const closeAuthModal = () => {
    setShowAuthModal(false);
    setAuthCallback(null);
  };

  return {
    showAuthModal,
    authCallback,
    openAuthModal,
    closeAuthModal,
    handleLoginSuccess,
  };
};