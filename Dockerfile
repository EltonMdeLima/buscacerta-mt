# --- Etapa 1: Build da Aplicação ---
# Use uma imagem Node.js para instalar todas as dependências (incluindo as de desenvolvimento)
# e construir a aplicação.
FROM node:20-alpine AS builder

# Define o diretório de trabalho dentro do contêiner.
WORKDIR /app

# Copia os arquivos de configuração do projeto.
# Isso permite que o Docker utilize o cache da camada se esses arquivos não mudarem.
COPY package.json package-lock.json ./

# Instala todas as dependências, incluindo as de desenvolvimento.
# Isso garante que bibliotecas como 'typescript' estejam disponíveis para o processo de build.
RUN npm install

# Copia o restante dos arquivos do projeto.
COPY . .

# Constrói a aplicação Next.js para produção.
# O comando 'npm run build' é executado neste ambiente com todas as dependências.
RUN npm run build

# --- Etapa 2: Imagem Final para Produção ---
# Usa uma nova imagem Node.js para criar uma imagem final mais leve.
# Esta imagem conterá apenas o essencial para executar a aplicação.
FROM node:20-alpine AS runner

# Define o diretório de trabalho.
WORKDIR /app

# Copia os arquivos essenciais do estágio de build.
# Isso inclui a pasta de build (.next), node_modules e outros arquivos necessários.
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/public ./public

# Define a porta que a aplicação irá expor.
EXPOSE 3000

# --- Comando Corrigido para iniciar a aplicação ---
# Este é o comando padrão do Next.js para iniciar em produção.
CMD ["npm", "start"]
