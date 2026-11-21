import React from 'react';

export interface CrosshairFrameProps {
  children: React.ReactNode;
  className?: string;
  showGrid?: boolean;
}

export function CrosshairFrame({ children, className = '', showGrid = false }: CrosshairFrameProps) {
  return (
    <div className={`relative border border-[var(--border)] ${showGrid ? 'bg-blueprint-grid' : ''} ${className}`}>
      {/* 4 subtle corner crosshair markers */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 -left-1.5 font-mono text-xs leading-none text-[var(--text-secondary)] opacity-60 select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 -right-1.5 font-mono text-xs leading-none text-[var(--text-secondary)] opacity-60 select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 -left-1.5 font-mono text-xs leading-none text-[var(--text-secondary)] opacity-60 select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 -right-1.5 font-mono text-xs leading-none text-[var(--text-secondary)] opacity-60 select-none"
      >
        +
      </span>

      {children}
    </div>
  );
}
