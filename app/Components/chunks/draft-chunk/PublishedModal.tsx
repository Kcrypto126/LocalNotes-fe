import React from "react";
import published from "~/assets/images/publishedModal.png"

interface PublishedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PublishedModal: React.FC<PublishedModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white shadow-xl p-6 flex flex-col items-center justify-center relative"
        onClick={(e) => e.stopPropagation()} 
      >
        <img
          src={published}
          alt="Published success"
          className="w-[597px] h-auto mb-4 mx-auto"
        />
      </div>
    </div>
  );
};

export default PublishedModal;
