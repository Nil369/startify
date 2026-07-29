import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Startify',
        short_name: 'Startify',
        description:
            'Business operating system for websites, CRM, bookings, invoices, and analytics.',
        start_url: '/',
        display: 'standalone',
        background_color: '#f8fafc',
        theme_color: '#2563eb',
        icons: [
            {
                src: '/favicon/startify_logo_192x192.png',
                sizes: '192x192',
                type: 'image/png',
            },
            {
                src: '/favicon/startify_logo_512x512.png',
                sizes: '512x512',
                type: 'image/png',
            },
        ],
    };
}
