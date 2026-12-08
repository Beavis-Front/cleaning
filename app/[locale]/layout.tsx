import type { Metadata } from 'next';
import { Fira_Sans_Condensed } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';

import Footer from '../components/Footer';

import '../globals.css';

// Импортируем файлы переводов
import ruMessages from '../../messages/ru.json';
import roMessages from '../../messages/ro.json';

const inter = Fira_Sans_Condensed({
    subsets: ['latin'],
    weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
    title: 'Уборка подъезда',
    description: 'Услуги по уборке подъездов в Кишиневе',
};

interface RootLayoutProps {
    children: React.ReactNode;
    params: { locale: string };
}

export default function RootLayout({ children, params: { locale } }: RootLayoutProps) {
    const messages = locale === 'ru' ? ruMessages : locale === 'ro' ? roMessages : null;

    if (!messages) {
        notFound();
    }

    return (
        <html lang={locale}>
            <body className={inter.className}>
                <NextIntlClientProvider locale={locale} messages={messages}>
                    <div id='app-root'>
                        {children}
                        <Footer />
                    </div>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
