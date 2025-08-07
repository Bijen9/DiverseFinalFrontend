'use client';

import '../styles/globals.css';
import '../styles/gallery.css';
import type { Metadata } from 'next';
import { Mulish, Belanosima } from 'next/font/google';

import { Header } from '../components/Header';
import Footer from '../components/Footer';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { usePathname } from 'next/navigation';
import { MantineProvider } from "@mantine/core"
import { Notifications } from '@mantine/notifications';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import '@mantine/dates/styles.css';
import Head from 'next/head';



const mulish = Mulish({ subsets: ['latin'], variable: '--font-mulish' });
const belanosima = Belanosima({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-belanosima',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <html lang="en">
     <head>
                <title>Diverse Creation</title>
                <link
                    rel="icon"
                    href="/favicon.svg"
                    type="image/png"
                    sizes="32x32"
                />
            </head>
      <body className={`${mulish.variable} ${belanosima.variable} font-body bg-[#F3F3F3]`}>
        <MantineProvider
          theme={{
            fontFamily: 'var(--font-body)',
            headings: { fontFamily: 'var(--font-header)' },
          }}
        >
          <Notifications  />
          <div className='flex flex-col min-h-screen'>

          {!isAdmin && <Header />}
          <main className='flex-grow '> 

          {children}
          </main>
          {!isAdmin && (
            <>
              <WhatsAppButton />
             

              <Footer  />
              
            </>
          )}
          </div>
        </MantineProvider>
      </body>
    </html>
  );
}
