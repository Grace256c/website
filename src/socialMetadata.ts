import type { Metadata } from 'next';
import { PUBLIC_SITE_URL } from './site';

const socialImage = {
  // Absolute URL on the public host, so previews work from any page.
  url: `${PUBLIC_SITE_URL}/brand/og.png`,
  width: 1200,
  height: 630,
  alt: 'Open Data Ensemble — Open-source field data tools. Good data. From the field. Offline.',
};

// Preserve shared fields when Next.js replaces nested metadata.
export function createSocialMetadata(
  title: string,
  description: string,
): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      title,
      description,
      type: 'website',
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [socialImage],
    },
  };
}
