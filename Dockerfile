# syntax=docker/dockerfile:1

FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app

# 1. Install dependencies
FROM base AS deps
RUN apk add --no-cache libc6-compat
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# 2. Build application
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Copy .env.production if present in build context (for build-time NEXT_PUBLIC_* vars)
RUN if [ -f .env.production ]; then cp .env.production .env; fi

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN pnpm build

# Locate server.js (handles both single-app and nested monorepo/workspace standalone output)
RUN SERVER_PATH="$(find /app/.next/standalone -maxdepth 4 -name 'server.js' | head -n 1)" \
    && test -n "$SERVER_PATH" \
    && echo "$SERVER_PATH" > /tmp/server_path \
    && dirname "$SERVER_PATH" > /tmp/standalone_dir

# 3. Production runner
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nextjs

# Copy standalone server bundle (normalized to /app)
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone /tmp/standalone-src/
RUN STANDALONE_DIR="$(cat /tmp/standalone_dir)" \
    && cp -R "$STANDALONE_DIR/." /app/

# Copy public and static assets next to server.js
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

RUN chown -R nextjs:nodejs /app

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]