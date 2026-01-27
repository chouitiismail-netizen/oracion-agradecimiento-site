import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Oraciones de agradecimiento',
        short_name: 'Oraciones Gratitud',
        description: 'Oraciones originales para dar gracias a Dios por la vida, la familia y las bendiciones; para cultivar un corazón agradecido cada día.',
        start_url: '/',
        display: 'standalone',
        background_color: '#f8f5f0',
        theme_color: '#8b7355',
        orientation: 'portrait-primary',
        icons: [
            {
                src: '/favicon.ico',
                sizes: 'any',
                type: 'image/x-icon',
            },
        ],
        categories: ['spirituality', 'lifestyle', 'religion'],
        lang: 'es',
    };
}
