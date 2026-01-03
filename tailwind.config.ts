import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                'deep-void': 'var(--color-deep-void)',
                'charcoal': 'var(--color-charcoal)',
                'cyber-red': 'var(--color-cyber-red)',
                'holographic': 'var(--color-holographic)',
                'muted-silver': 'var(--color-muted-silver)',
                'terminal-green': 'var(--color-terminal-green)',
                'warning-amber': 'var(--color-warning-amber)',
            },
            fontFamily: {
                'heading': 'var(--font-family-heading)',
                'body': 'var(--font-family-body)',
            },
            fontSize: {
                'h1': 'var(--font-size-h1)',
                'h2': 'var(--font-size-h2)',
                'h3': 'var(--font-size-h3)',
                'h4': 'var(--font-size-h4)',
                'body': 'var(--font-size-body)',
                'small': 'var(--font-size-small)',
                'caption': 'var(--font-size-caption)',
                'button': 'var(--font-size-button)',
            },
            fontWeight: {
                'h1': 'var(--font-weight-h1)',
                'h2': 'var(--font-weight-h2)',
                'h3': 'var(--font-weight-h3)',
                'h4': 'var(--font-weight-h4)',
                'body': 'var(--font-weight-body)',
                'small': 'var(--font-weight-small)',
                'caption': 'var(--font-weight-caption)',
                'button': 'var(--font-weight-button)',
            },
            letterSpacing: {
                'h1': 'var(--letter-spacing-h1)',
                'h2': 'var(--letter-spacing-h2)',
                'h3': 'var(--letter-spacing-h3)',
                'h4': 'var(--letter-spacing-h4)',
                'body': 'var(--letter-spacing-body)',
                'small': 'var(--letter-spacing-small)',
                'caption': 'var(--letter-spacing-caption)',
                'button': 'var(--letter-spacing-button)',
            },
            animation: {
                'glow': 'glow 2s ease-in-out infinite alternate',
                'pulse-red': 'pulse 1.5s ease-in-out infinite',
            },
            keyframes: {
                glow: {
                    '0%': { boxShadow: '0 0 5px rgba(255, 31, 31, 0.2)' },
                    '100%': { boxShadow: '0 0 20px rgba(255, 31, 31, 0.6)' },
                }
            },
            backdropBlur: {
                'xs': '2px',
                'md': '10px',
                'xl': '20px',
            },
        },
    },
    plugins: [],
}
export default config