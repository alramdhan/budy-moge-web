import {motion} from 'motion/react';

interface EagleMarkProps {
  className?: string;
  animated?: boolean;
}

export function EagleMark({className = 'w-10 h-10', animated = false}: EagleMarkProps) {
  const pathTransition = {
    duration: 0.9,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {animated ? (
        <>
          <motion.path
            d="M4 12L26 17L32 9L38 17L60 12L44 23L52 31L32 25L12 31L20 23L4 12Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="miter"
            initial={{pathLength: 0, opacity: 0.3}}
            whileInView={{pathLength: 1, opacity: 1}}
            viewport={{once: true, amount: 0.4}}
            transition={pathTransition}
          />
          <motion.path
            d="M32 9L36 4L41 7L35 12"
            stroke="#D97706"
            strokeWidth="1.6"
            strokeLinecap="square"
            initial={{pathLength: 0, opacity: 0}}
            whileInView={{pathLength: 1, opacity: 1}}
            viewport={{once: true, amount: 0.4}}
            transition={{...pathTransition, delay: 0.25}}
          />
        </>
      ) : (
        <>
          <path
            d="M4 12L26 17L32 9L38 17L60 12L44 23L52 31L32 25L12 31L20 23L4 12Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="miter"
          />
          <path
            d="M32 9L36 4L41 7L35 12"
            stroke="#D97706"
            strokeWidth="1.6"
            strokeLinecap="square"
          />
        </>
      )}
    </svg>
  );
}
