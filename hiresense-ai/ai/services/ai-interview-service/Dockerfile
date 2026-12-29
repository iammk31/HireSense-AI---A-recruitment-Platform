FROM node:22-alpine
RUN apk add --no-cache openssl python3 gcc g++ musl-dev openjdk17-jdk go rust php84 ruby bash sqlite \
  && ([ -e /usr/bin/php ] || ln -sf /usr/bin/php84 /usr/bin/php)

WORKDIR /app
COPY package*.json ./
COPY backend/shared/package.json ./backend/shared/
COPY ai/shared/package.json ./ai/shared/
COPY ai/services/ai-interview-service/package.json ./ai/services/ai-interview-service/
RUN npm install --workspace=backend/shared --workspace=ai/shared --workspace=ai/services/ai-interview-service

COPY scripts/run-prisma.mjs ./scripts/run-prisma.mjs
COPY backend/shared ./backend/shared
COPY ai/shared ./ai/shared
COPY ai/services/ai-interview-service ./ai/services/ai-interview-service
RUN npm run prisma:generate --workspace=ai-interview-service

EXPOSE 5006
CMD ["npm", "run", "start", "--workspace=ai-interview-service"]
