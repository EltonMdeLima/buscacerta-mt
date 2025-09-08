// src/app/page.tsx
import { redirect } from 'next/navigation';

export default function HomePage() {
  // Redireciona a rota raiz diretamente para a página de login
  redirect('/auth/login');
}