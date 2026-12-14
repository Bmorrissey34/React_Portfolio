import './globals.css';
import '@fontsource-variable/manrope';
import { MotionProvider } from '@/components/motion';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: 'Brendan Morrissey | Software Developer',
  description:
    'Brendan Morrissey software developer portfolio featuring full-stack web apps, Java/Spring Boot projects, resume, and contact links.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-background text-slate-50 antialiased">
        <noscript><style>{`.motion-toggle, [aria-controls="primary-navigation"] { display: none; } #primary-navigation { display: flex; } .site-header { position: static; }`}</style></noscript>
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
