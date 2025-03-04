
// Définitions des animations pour l'application
// Ces animations peuvent être utilisées dans les composants React

export const fadeIn = {
  from: { opacity: '0' },
  to: { opacity: '1' },
};

export const fadeInDown = {
  from: { opacity: '0', transform: 'translateY(-10px)' },
  to: { opacity: '1', transform: 'translateY(0)' },
};

export const fadeInUp = {
  from: { opacity: '0', transform: 'translateY(10px)' },
  to: { opacity: '1', transform: 'translateY(0)' },
};

export const slideInLeft = {
  from: { transform: 'translateX(-100%)' },
  to: { transform: 'translateX(0)' },
};

export const slideInRight = {
  from: { transform: 'translateX(100%)' },
  to: { transform: 'translateX(0)' },
};

export const pulseOpacity = {
  '0%, 100%': { opacity: '1' },
  '50%': { opacity: '0.5' },
};

export const scaleIn = {
  from: { opacity: '0', transform: 'scale(0.95)' },
  to: { opacity: '1', transform: 'scale(1)' },
};

export const expand = {
  from: { transform: 'scaleX(0)' },
  to: { transform: 'scaleX(1)' },
};

// Utilisation: Ces définitions d'animations peuvent être utilisées avec les classes 
// d'animation de Tailwind CSS ou avec des bibliothèques d'animation comme Framer Motion
