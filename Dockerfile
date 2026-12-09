# syntax=docker/dockerfile:1
# Production image for Matthieu Munoz Portfolio.
#   docker build --target web -t portfolio-web .

ARG NODE_VERSION=26
FROM node:${NODE_VERSION}-alpine AS base
# Node 25+ no longer ships corepack, so pin pnpm explicitly.
RUN npm install -g pnpm@12.25.1 && apk add --no-cache libc6-compat
ENV PNPM_HOME=/pnpm CI=1 NEXT_TELEMETRY_DISABLED=1
WORKDIR /app

# --- Dependencies -----------------------------------------------------------
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm-portfolio,target=/pnpm/store pnpm install --frozen-lockfile

# --- Build ------------------------------------------------------------------
FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ARG APP_VERSION=dev
ARG NEXT_PUBLIC_SITE_URL=https://matthieu-mnz.fr
ARG NEXT_PUBLIC_FULLPAGE_LICENSE_KEY=""
ARG NEXT_PUBLIC_MAPBOX_STYLE_ID=matthieumunoz/cl4ji3z2f001814mqlqqu6ndt
ARG NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=""
ARG NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=""
ARG NEXT_PUBLIC_EMAILJS_SERVICE_ID=""
ARG NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=""

ENV APP_VERSION=${APP_VERSION} \
    NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL} \
    NEXT_PUBLIC_FULLPAGE_LICENSE_KEY=${NEXT_PUBLIC_FULLPAGE_LICENSE_KEY} \
    NEXT_PUBLIC_MAPBOX_STYLE_ID=${NEXT_PUBLIC_MAPBOX_STYLE_ID} \
    NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=${NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN} \
    NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=${NEXT_PUBLIC_EMAILJS_PUBLIC_KEY} \
    NEXT_PUBLIC_EMAILJS_SERVICE_ID=${NEXT_PUBLIC_EMAILJS_SERVICE_ID} \
    NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=${NEXT_PUBLIC_EMAILJS_TEMPLATE_ID}

RUN pnpm build

# --- Runtime ----------------------------------------------------------------
FROM node:${NODE_VERSION}-alpine AS web
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
ARG APP_VERSION=dev
ENV APP_VERSION=${APP_VERSION}

RUN addgroup -S -g 1001 portfolio && adduser -S -u 1001 -G portfolio portfolio
COPY --from=build --chown=portfolio:portfolio /app/.next/standalone ./
COPY --from=build --chown=portfolio:portfolio /app/.next/static ./.next/static
COPY --from=build --chown=portfolio:portfolio /app/public ./public

USER portfolio
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.js"]
