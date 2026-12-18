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

// Headings: hero name, section titles, case study pages. Variable weight, 300 to 700.
export const cormorant = localFont({
  src: [
    { path: './cormorant-garamond/CormorantGaramond-VariableFont_wght.ttf', weight: '300 700', style: 'normal' },
    { path: './cormorant-garamond/CormorantGaramond-Italic-VariableFont_wght.ttf', weight: '300 700', style: 'italic' },
  ],
  display: 'swap',
  fallback: ['Georgia', 'serif'],
  // Size-matched Times stand-in while the font loads, so headings don't reflow on swap.
  adjustFontFallback: 'Times New Roman',
  variable: '--font-cormorant',
});
