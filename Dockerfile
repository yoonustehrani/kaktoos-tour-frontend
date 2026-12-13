# syntax=docker/dockerfile:1.7

# ---------- Base ----------
FROM node:22-alpine AS base
# libc6-compat is often needed for Alpine compatibility
RUN apk add --no-cache libc6-compat
# Enable pnpm via corepack (pins to the version in your package.json)
RUN corepack enable && corepack prepare pnpm@latest --activate
# Create /app owned by node so the non-root user can write to it
RUN mkdir -p /app && chown node:node /app
WORKDIR /app
USER node

# ---------- Dependencies ----------
FROM base AS deps
# Copy manifests for optimal layer caching, owned by node
COPY --chown=node:node package.json pnpm-lock.yaml* .npmrc* ./
# Cache mount is made writable by node via uid/gid so pnpm can write to the store
RUN --mount=type=cache,id=pnpm,target=/home/node/.pnpm-store,uid=1000,gid=1000 \
    pnpm install --frozen-lockfile --store-dir=/home/node/.pnpm-store

# ---------- Builder ----------
FROM base AS builder
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production
# Copy node_modules from deps, owned by node
COPY --from=deps --chown=node:node /app/node_modules ./node_modules
# Copy source code, owned by node
COPY --chown=node:node . .
# Build runs as node, so .next and next-env.d.ts are created as node:node
RUN pnpm build

# ---------- Runner ----------
FROM base AS runner
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Copy standalone server and its bundled dependencies to /app
COPY --from=builder --chown=node:node /app/.next/standalone ./
# Copy static assets and public files
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public

EXPOSE 3000

CMD ["node", "server.js"]
