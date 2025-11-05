import React from "react";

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
        className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center justify-center relative"
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        <img
          src="/b9b6167f-bbee-482c-94df-b49b317b9dfd.png"
          alt="Published success"
          className="w-80 h-auto mb-4"
        />
      </div>
    </div>
  );
};

export default PublishedModal;
