import localFont from 'next/font/local';

export const silvex = localFont({
  src: [
    { path: './SilvexEditorial-Regular.ttf', weight: '400', style: 'normal' },
    { path: './SilvexEditorial-Italic.ttf', weight: '400', style: 'italic' },
    { path: './SilvexEditorial-SemiBold.ttf', weight: '600', style: 'normal' },
    { path: './SilvexEditorial-Bold.ttf', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-silvex',
});
