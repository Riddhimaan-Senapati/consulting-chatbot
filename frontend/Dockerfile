FROM oven/bun:1 AS base

# Build the application
FROM base AS builder
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

# Run the application
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production

COPY --from=builder /app/.next ./.next
# Copy dependencies needed for the runner image if any (usually not all are needed)
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./

COPY . .

EXPOSE 3000

CMD ["bun", "run", "start"]
