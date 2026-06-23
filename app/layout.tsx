import './globals.css';

export const metadata = {
  title: 'Brendan Morrissey | Software Developer',
  description:
    'Brendan Morrissey software developer portfolio featuring full-stack web apps, Java/Spring Boot projects, practical AI-assisted development, resume, and contact links.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-background text-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
