FROM node:22-alpine AS builder
COPY --from=oven/bun:1.3.9-alpine /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

FROM oven/bun:1.3.9-alpine
WORKDIR /app
COPY --from=builder /app/out ./out
COPY server.mjs ./
ENV BIND=0.0.0.0 PORT=80
EXPOSE 80
CMD ["bun", "server.mjs"]
