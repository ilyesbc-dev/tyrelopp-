import React from 'react';

interface LogoProps {
  onClick?: () => void;
  light?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ onClick, light }) => (
  <span
    className="logo"
    onClick={onClick}
    style={light ? { color: '#fff' } : undefined}
    role={onClick ? 'button' : undefined}
    tabIndex={onClick ? 0 : undefined}
    onKeyDown={
      onClick
        ? (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onClick();
            }
          }
        : undefined
    }
  >
    <svg className="logo-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#063D2E" />
      <circle
        cx="16"
        cy="16"
        r="9.5"
        stroke="#24A148"
        strokeWidth="3.6"
        strokeDasharray="40 16"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="4" fill="#7ddc4a" />
    </svg>
    <span>TyreLoop</span>
  </span>
);
