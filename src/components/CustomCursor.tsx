import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [clicking, setClicking] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches;
    if (isTouchDevice) return;

    const move = (e: MouseEvent) => {
      if (!cursorRef.current) return;
      cursorRef.current.style.left = `${e.clientX}px`;
      cursorRef.current.style.top = `${e.clientY}px`;
      setVisible(true);
    };

    const down = () => setClicking(true);
    const up = () => setClicking(false);
    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    document.addEventListener('mousemove', move);
    document.addEventListener('mousedown', down);
    document.addEventListener('mouseup', up);
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);

    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mousedown', down);
      document.removeEventListener('mouseup', up);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseenter', enter);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`custom-cursor ${clicking ? 'clicking' : ''}`}
      style={{ opacity: visible ? 1 : 0 }}
    >
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Hibiscus bloom cursor */}
        <circle cx="16" cy="16" r="4" fill="#C97A2A" />
        {/* 5 petals */}
        <ellipse cx="16" cy="8" rx="3" ry="5.5" fill="#8B1A2C" opacity="0.85" />
        <ellipse cx="16" cy="8" rx="3" ry="5.5" fill="#8B1A2C" opacity="0.85"
          transform="rotate(72 16 16)" />
        <ellipse cx="16" cy="8" rx="3" ry="5.5" fill="#8B1A2C" opacity="0.85"
          transform="rotate(144 16 16)" />
        <ellipse cx="16" cy="8" rx="3" ry="5.5" fill="#8B1A2C" opacity="0.85"
          transform="rotate(216 16 16)" />
        <ellipse cx="16" cy="8" rx="3" ry="5.5" fill="#8B1A2C" opacity="0.85"
          transform="rotate(288 16 16)" />
        <circle cx="16" cy="16" r="3" fill="#C97A2A" />
        <circle cx="16" cy="16" r="1.5" fill="#F5EDD8" />
      </svg>
    </div>
  );
}
