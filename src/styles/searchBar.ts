import { cva } from 'class-variance-authority';

export const searchBarStyles = {
  label: cva('block text-xs font-medium text-muted-foreground', {
    variants: {
      theme: {
        dark: 'text-white',
        light: 'text-black',
      },
    },
  }),
  input: cva('w-full bg-transparent outline-none', {
    variants: {
      theme: {
        dark: 'text-white placeholder:text-white/30',
        light: 'text-black placeholder:text-black/30',
      },
    },
  }),
  button: cva(
    [
      'flex size-[60px] shrink-0 items-center justify-center rounded-2xl text-white',
      'transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    ],
    {
      variants: {
        theme: {
          dark: 'bg-[#28124D]',
          light: 'bg-[#6C40B5]',
        },
      },
    },
  ),
};
