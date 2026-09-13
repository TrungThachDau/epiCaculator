import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'EpiCaculator - Y Học Dự Phòng',
    short_name: 'EpiCaculator',
    description: 'Công cụ tính nhanh Dịch tễ học & Y học dự phòng',
    start_url: '/',
    display: 'standalone',
    background_color: '#f7f9fa',
    theme_color: '#10b981',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/icon.svg',
        sizes: '192x192 512x512',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/icon.svg',
        sizes: '192x192 512x512',
        type: 'image/svg+xml',
        purpose: 'maskable',
      },
    ],
  };
}
