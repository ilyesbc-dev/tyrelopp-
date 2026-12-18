import React from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ open, onClose, children }) => {
  if (!open) return null;

  return (
    <div id="modal">
      <div
        className="ov"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="box">
          {children}
          <p style={{ margin: '1rem 0 0', textAlign: 'right' }}>
            <button className="btn o s" onClick={onClose}>
              Close
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
