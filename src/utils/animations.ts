
import { keyframes } from "tailwindcss/defaultTheme";

export const fadeIn = keyframes({
  from: { opacity: '0' },
  to: { opacity: '1' },
});

export const fadeInDown = keyframes({
  from: { opacity: '0', transform: 'translateY(-10px)' },
  to: { opacity: '1', transform: 'translateY(0)' },
});

export const fadeInUp = keyframes({
  from: { opacity: '0', transform: 'translateY(10px)' },
  to: { opacity: '1', transform: 'translateY(0)' },
});

export const slideInLeft = keyframes({
  from: { transform: 'translateX(-100%)' },
  to: { transform: 'translateX(0)' },
});

export const slideInRight = keyframes({
  from: { transform: 'translateX(100%)' },
  to: { transform: 'translateX(0)' },
});

export const pulseOpacity = keyframes({
  '0%, 100%': { opacity: '1' },
  '50%': { opacity: '0.5' },
});

export const scaleIn = keyframes({
  from: { opacity: '0', transform: 'scale(0.95)' },
  to: { opacity: '1', transform: 'scale(1)' },
});

export const expand = keyframes({
  from: { transform: 'scaleX(0)' },
  to: { transform: 'scaleX(1)' },
});
