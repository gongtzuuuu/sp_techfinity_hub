import { cva } from 'class-variance-authority';

export const weatherStyles = {
  title: cva('text-base', {
    variants: {
      theme: {
        dark: 'text-white',
        light: 'text-black',
      },
    },
  }),
  degree: cva('text-8xl font-bold', {
    variants: {
      theme: {
        dark: 'text-white',
        light: 'text-[#6C40B5]',
      },
    },
  }),
  text: cva('text-base', {
    variants: {
      theme: {
        dark: 'text-white',
        light: 'text-[#666666]',
      },
    },
  }),
  background: cva('flex rounded-3xl shadow-xl p-7', {
    variants: {
      theme: {
        dark: 'bg-[#1A1A1A]/30',
        light: 'border border-white/50 bg-white/20',
      },
    },
  }),
  rowBackground: cva(
    'flex justify-between items-center rounded-2xl p-4 gap-2',
    {
      variants: {
        theme: {
          dark: 'bg-[#1A1A1A]/50',
          light: 'bg-white/40',
        },
      },
    },
  ),
  timestamp: cva('text-sm lg:text-base', {
    variants: {
      theme: {
        dark: 'text-white/50',
        light: 'text-black',
      },
    },
  }),
  button: cva(
    [
      'flex size-[34px] items-center justify-center rounded-full',
      'transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    ],
    {
      variants: {
        theme: {
          dark: 'border border-white/40 text-slate-400',
          light: 'bg-white text-slate-600 shadow-lg',
        },
      },
    },
  ),
};
