// src/app/layout.tsx
import { Provider } from "@/components/Provider";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body>
        {/* Agora, envolvemos a aplicação com o nosso componente de cliente `Provider` */}
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}