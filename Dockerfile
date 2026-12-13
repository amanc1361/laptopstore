ARG NODE_IMAGE=node:22-alpine
FROM ${NODE_IMAGE} AS dependencies
USER root
RUN rm -rf /app
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --include=dev

FROM ${NODE_IMAGE} AS builder
USER root
RUN rm -rf /app
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
ENV COMMERCE_API_ORIGIN=http://backend:8080
COPY --from=dependencies /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM ${NODE_IMAGE} AS runner
USER root
RUN rm -rf /app
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
