import React from "react";

const ModalWrapper = ({ children, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md rounded-lg bg-white dark:bg-[#0b1220] shadow-lg p-6">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
          aria-label="Close modal">
          ✕
        </button>
        <div>{children}</div>
      </div>
    </div>
  );
};

export default ModalWrapper;
