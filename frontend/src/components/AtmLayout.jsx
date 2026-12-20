import { useEffect, useState } from 'react';

/**
 * The original ATM screens are a 1550 x 830 picture with buttons placed at exact pixel positions.
 * To get the very same screen in the browser, we build the same 1550 x 830 stage and scale it to
 * fit the window. Every <Abs x y w h> below uses the ORIGINAL Swing setBounds(x, y, w, h) numbers.
 */
const STAGE_W = 1550;
const STAGE_H = 830;
// centre of the ATM glass screen - used to zoom in on phones
const SCREEN_CX = 630;
const SCREEN_CY = 300;

function useViewport() {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return size;
}

export default function AtmLayout({ children }) {
  const { w, h } = useViewport();

  let scale;
  let left;
  let top;
  if (w >= 900) {
    // desktop / tablet: show the whole ATM
    scale = Math.min(w / STAGE_W, h / STAGE_H);
    left = (w - STAGE_W * scale) / 2;
    top = (h - STAGE_H * scale) / 2;
  } else {
    // phone: zoom in on the screen so buttons stay tappable
    scale = w / 520;
    left = w / 2 - SCREEN_CX * scale;
    top = h / 2 - SCREEN_CY * scale;
  }

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#eeeeee]">
      <div
        className="absolute select-none"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          left,
          top,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          backgroundImage: "url('/icon/atm2.png')",
          backgroundSize: '100% 100%',
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** Absolute box using the original Swing bounds. */
export function Abs({ x, y, w, h, className = '', children }) {
  return (
    <div className={`absolute ${className}`} style={{ left: x, top: y, width: w, height: h }}>
      {children}
    </div>
  );
}

/** White text drawn on the ATM glass (JLabel with Color.WHITE). */
export function AtmText({ x, y, w, h = 35, size = 16, children }) {
  return (
    <Abs x={x} y={y} w={w} h={h} className="whitespace-nowrap font-bold text-white">
      <span style={{ fontSize: size, lineHeight: `${h}px` }}>{children}</span>
    </Abs>
  );
}

/** Teal ATM button (new Color(65,125,128)). */
export function AtmButton({ x, y, w = 150, h = 35, onClick, disabled, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="absolute border border-[#2d5558] bg-atm text-xs font-bold text-white hover:brightness-110 active:brightness-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      style={{ left: x, top: y, width: w, height: h }}
    >
      {children}
    </button>
  );
}

/** Teal text field with white text (TextField / JPasswordField on the ATM screen). */
export function AtmInput({ x, y, w, h = 25, onEnter, ...props }) {
  return (
    <input
      {...props}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && onEnter) onEnter();
      }}
      className="absolute border border-[#2d5558] bg-atm px-1 font-raleway font-bold text-white outline-none focus:border-white"
      style={{ left: x, top: y, width: w, height: h, fontSize: 22, lineHeight: `${h}px` }}
    />
  );
}
