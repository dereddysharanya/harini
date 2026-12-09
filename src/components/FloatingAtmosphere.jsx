import React, { useMemo } from 'react';

const HEART_ITEMS = [
  { id: 'h1', left: '6%', size: 14, duration: 15, delay: 0, kind: 'heart' },
  { id: 'h2', left: '16%', size: 11, duration: 19, delay: 2.5, kind: 'petal' },
  { id: 'h3', left: '28%', size: 16, duration: 17, delay: 5, kind: 'sparkle' },
  { id: 'h4', left: '42%', size: 12, duration: 21, delay: 1.5, kind: 'heart' },
  { id: 'h5', left: '56%', size: 14, duration: 16, delay: 4, kind: 'petal' },
  { id: 'h6', left: '68%', size: 11, duration: 18, delay: 6.5, kind: 'sparkle' },
  { id: 'h7', left: '79%', size: 15, duration: 14, delay: 3, kind: 'heart' },
  { id: 'h8', left: '90%', size: 12, duration: 20, delay: 7.5, kind: 'petal' },
  { id: 'h9', left: '94%', size: 10, duration: 16, delay: 2, kind: 'sparkle' },
];

export default function FloatingAtmosphere() {
  const particles = useMemo(() => HEART_ITEMS, []);

  return (
    <div className="floating-atmosphere" aria-hidden="true">
      {particles.map((item) => (
        <span
          key={item.id}
          className={`float-particle float-particle--${item.kind}`}
          style={{
            left: item.left,
            width: `${item.size}px`,
            height: `${item.size}px`,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
          }}
        >
          {item.kind === 'heart' && (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {item.kind === 'petal' && (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8 6.5 5 11 7 16c1.5 3.6 5 5.5 5 5.5s3.5-1.9 5-5.5c2-5-1-9.5-5-14z" />
            </svg>
          )}
          {item.kind === 'sparkle' && (
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
}
