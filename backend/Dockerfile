FROM oven/bun:1.4.0 AS bun
FROM node:24-bookworm-slim
COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates openssl && rm -rf /var/lib/apt/lists/*
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY prisma prisma
COPY src src
COPY scripts scripts
COPY tsconfig.json prisma.config.ts ./
RUN bun run build
ENV NODE_ENV=production PORT=3001
USER node
EXPOSE 3001
CMD ["node", "dist/server.js"]
