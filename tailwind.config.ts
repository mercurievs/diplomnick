import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}'
    ],
    theme: {
        extend: {
            colors: {
                primary: '#0F172A',
                secondary: '#2563EB',
                accent: '#F59E0B',
                background: '#F8FAFC',
                surface: '#FFFFFF',
                textPrimary: '#0F172A',
                textSecondary: '#64748B'
            },
            boxShadow: {
                card: '0 8px 30px rgba(15, 23, 42, 0.08)',
                cardHover: '0 14px 38px rgba(15, 23, 42, 0.14)',
                surface: '0 8px 24px rgba(15, 23, 42, 0.06)'
            },
            borderRadius: {
                xl: '12px',
                '2xl': '16px'
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(12px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.96)' },
                    '100%': { opacity: '1', transform: 'scale(1)' }
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' }
                },
                glowPulse: {
                    '0%, 100%': { opacity: '0.45' },
                    '50%': { opacity: '0.8' }
                },
                shimmer: {
                    '100%': { transform: 'translateX(100%)' }
                }
            },
            animation: {
                fadeInUp: 'fadeInUp 0.6s ease-out forwards',
                scaleIn: 'scaleIn 0.5s ease-out forwards',
                float: 'float 6s ease-in-out infinite',
                glowPulse: 'glowPulse 4s ease-in-out infinite',
                shimmer: 'shimmer 1.2s infinite'
            }
        }
    },
    plugins: []
};

export default config;
