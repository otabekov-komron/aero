import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './styles/globals.scss';
import ThemeProvider from '@/components/ThemeProvider';
import ScrollProgress from '@/components/ScrollProgress';
import PageTransition from '@/components/PageTransition';
import ScrollToTop from '@/components/ScrollToTop';
import CustomCursor from '@/components/CustomCursor';
import ParticleEffect from '@/components/ParticleEffect';
import Script from 'next/script';

const inter = Inter({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    display: 'swap',
    variable: '--font-inter',
});

export const metadata: Metadata = {
    title: 'ELD Compliance Made Simple',
    description: 'Track, manage and stay compliant with our ELD solution.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning className={inter.variable}>
            <body className={inter.className}>
                <Script id="theme-script" strategy="beforeInteractive">
                    {`
                        (function() {
                            const STORAGE_KEY = 'theme';
                            const DARK_THEME = 'dark';
                            const LIGHT_THEME = 'light';
                            const DATA_ATTR = 'data-theme';

                            try {
                                const savedTheme = localStorage.getItem(STORAGE_KEY);
                                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                                const theme = savedTheme || (prefersDark ? DARK_THEME : LIGHT_THEME);
                                document.documentElement.setAttribute(DATA_ATTR, theme);
                            } catch (e) {
                                console.error('Theme initialization failed:', e);
                            }
                        })();
                    `}
                </Script>
                <ParticleEffect />
                <CustomCursor />
                <ScrollProgress />
                <ScrollToTop />
                <ThemeProvider>
                    {/* <PageTransition>{children}</PageTransition> */}
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
