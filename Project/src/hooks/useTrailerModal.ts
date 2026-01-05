import { useState } from "react";

export const useTrailerModal = () => {
  const [showTrailerModal, setShowTrailerModal] = useState(false);

  const openTrailerModal = () => {
    setShowTrailerModal(true);
  };

  const closeTrailerModal = () => {
    setShowTrailerModal(false);
  };

  return {
    showTrailerModal,
    openTrailerModal,
    closeTrailerModal,
  };
};