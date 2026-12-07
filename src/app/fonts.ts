import { Archivo, Instrument_Sans, IBM_Plex_Mono, IBM_Plex_Sans_Arabic } from 'next/font/google';

export const display = Archivo({
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  weight: 'variable',
  variable: '--font-display',
  display: 'swap',
});

export const text = Instrument_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '600'],
  variable: '--font-text',
  display: 'swap',
});

export const mono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  variable: '--font-mono',
  display: 'swap',
});

export const arabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-arabic',
  display: 'swap',
});
