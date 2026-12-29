FROM node:22-alpine
RUN apk add --no-cache openssl

WORKDIR /app
COPY package*.json ./
COPY backend/shared/package.json ./backend/shared/
COPY backend/services/analytics-service/package.json ./backend/services/analytics-service/
RUN npm install --workspace=backend/shared --workspace=backend/services/analytics-service

COPY scripts/run-prisma.mjs ./scripts/run-prisma.mjs
COPY backend/shared ./backend/shared
COPY backend/services/analytics-service ./backend/services/analytics-service
RUN npm run prisma:generate --workspace=analytics-service

EXPOSE 5007
CMD ["npm", "run", "start", "--workspace=analytics-service"]
