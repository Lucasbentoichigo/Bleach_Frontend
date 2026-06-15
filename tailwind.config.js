/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
    theme: {
        extend: {
            boxShadow: {
                aura: '0 0 0 1px rgba(255,255,255,0.08), 0 0 30px rgba(56,189,248,0.18), 0 0 70px rgba(168,85,247,0.12)',
            },
            backgroundImage: {
                'grid-soul':
                    'radial-gradient(circle at top, rgba(56,189,248,0.12), transparent 40%), linear-gradient(to bottom, rgba(15,23,42,0.98), rgba(2,6,23,1))',
            },
            fontFamily: {
                display: ['Inter', 'ui-sans-serif', 'system-ui'],
                body: ['Inter', 'ui-sans-serif', 'system-ui'],
            },
        },
    },
    plugins: [],
};
