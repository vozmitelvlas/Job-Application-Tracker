
# Stage 1: установка зависимостей
FROM node:24-alpine AS deps

WORKDIR /app

COPY package.json package-lock.json ./

COPY frontend/package.json frontend/package-lock.json ./frontend/

RUN npm ci
RUN npm ci --prefix frontend


# Stage 2: сборка Next.js
FROM node:24-alpine AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/frontend/node_modules ./frontend/node_modules

COPY . .

RUN npm run build --prefix frontend


# Stage 3: production
FROM node:24-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

COPY --from=builder --chown=node:node /app/frontend/.next/standalone ./

COPY --from=builder --chown=node:node /app/frontend/.next/static ./frontend/.next/static

COPY --from=builder --chown=node:node /app/frontend/public ./frontend/public

USER node

EXPOSE 3000

CMD ["node", "frontend/server.js"]
