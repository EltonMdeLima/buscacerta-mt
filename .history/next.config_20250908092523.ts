/** @type {import('next').NextConfig} */
const nextConfig = {
  // Propriedade 'images' para configurar o carregamento de imagens
  images: {
    // Lista de domínios permitidos para carregamento de imagens externas
    domains: [
      'upload.wikimedia.org',
      // Adicione aqui outros domínios de imagens se for necessário no futuro
    ],
  },
};

module.exports = nextConfig;