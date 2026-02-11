FROM oven/bun:1.1 AS builder

WORKDIR /app
COPY package*.json ./
RUN bun install
COPY app ./app

RUN bun run build

FROM node:22-slim AS runner

USER node
WORKDIR /app

COPY --chown=node:node package*.json ./
RUN npm install --omit=dev --ignore-scripts
COPY --from=builder --chown=node:node /app/dist ./dist

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s \
  CMD curl -f http://localhost:3001/health || exit 1

CMD ["node", "dist/server.js"]
