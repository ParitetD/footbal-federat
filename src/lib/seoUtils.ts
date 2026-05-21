import type { Metadata } from 'next';

interface PageMetadataParams {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export function generatePageMetadata(params: PageMetadataParams): Metadata {
  const { title, description, path, image } = params;
  const baseUrl = 'https://kfu.kg';
  const url = `${baseUrl}${path}`;

  return {
    title: `${title} | Кыргызский Футбольный Союз`,
    description,
    keywords: ['футбол', 'Кыргызстан', 'КФС', 'Кыргызский Футбольный Союз'],
    openGraph: {
      title: `${title} | КФС`,
      description,
      url,
      type: 'website',
      locale: 'ru_RU',
      images: image ? [{
        url: image,
        width: 1200,
        height: 630,
        alt: title
      }] : undefined
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | КФС`,
      description
    },
    alternates: {
      canonical: url
    }
  };
}
