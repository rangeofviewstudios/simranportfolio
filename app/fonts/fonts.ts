import localFont from 'next/font/local';

// Display text (hero deck, stat figures, skill list, story titles). Only Regular is used.
export const silvex = localFont({
  src: [{ path: './SilvexEditorial-Regular.ttf', weight: '400', style: 'normal' }],
  display: 'swap',
  variable: '--font-silvex',
});

// Headlines and nameplate. One weight, 600, cut from the variable font and trimmed to Latin.
export const cormorant = localFont({
  src: [
    { path: './cormorant-garamond/CormorantGaramond-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: './cormorant-garamond/CormorantGaramond-SemiBoldItalic.woff2', weight: '600', style: 'italic' },
  ],
  display: 'swap',
  fallback: ['Georgia', 'serif'],
  // Size-matched Times stand-in while the font loads, so headings don't reflow on swap.
  adjustFontFallback: 'Times New Roman',
  variable: '--font-cormorant',
});

// Blackletter, for nameplate option B only. Not preloaded: the browser fetches it only where it is used.
export const blackletter = localFont({
  src: [{ path: './unifraktur-maguntia/UnifrakturMaguntia-Book.ttf', weight: '400', style: 'normal' }],
  display: 'swap',
  preload: false,
  fallback: ['Georgia', 'serif'],
  variable: '--font-blackletter',
});
