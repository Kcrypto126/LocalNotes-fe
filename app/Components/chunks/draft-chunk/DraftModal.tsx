import React from "react";
import draft from "~/assets/images/draftImage.png"

interface PublishedModalProps {
  onClose: () => void;
}

const DraftedModal: React.FC<PublishedModalProps> = ({ onClose }) => {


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
          src={draft}
          alt="Published success"
          className="w-[597px] h-auto mb-4 mx-auto"
        />
      </div>
    </div>
  );
};

export default DraftedModal;
