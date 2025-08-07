FROM ghcr.io/devopsprabin/node:20-alpine AS builder
ARG _ENV
WORKDIR /app

COPY . .
RUN pnpm install 
ENV NODE_ENV=production

COPY .env.$_ENV .env.production
RUN pnpm run build

FROM ghcr.io/devopsprabin/node:20-alpine
WORKDIR /app
ENV NODE_ENV=production

# COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
