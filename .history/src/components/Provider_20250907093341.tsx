import React, { ReactNode } from 'react';

interface AppProviderProps {
    children: ReactNode;
}

const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
    // Adicione aqui outros providers conforme necessário, por exemplo:
    // - ThemeProvider
    // - AuthProvider
    // - QueryClientProvider
    // - etc.

    return (
        <>
            {children}
        </>
    );
};

export default AppProvider;