import React from 'react';
import { AppProvider } from '../providers/AppProvider';

// Importe aqui o seu Provider personalizado

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="pt-BR">
            <body>
                <AppProvider>
                    {children}
                </AppProvider>
            </body>
        </html>
    );
}