FROM node:22-alpine
RUN apk add --no-cache openssl

WORKDIR /app
COPY package*.json ./
COPY backend/shared/package.json ./backend/shared/
COPY backend/services/notification-service/package.json ./backend/services/notification-service/
RUN npm install --workspace=backend/shared --workspace=backend/services/notification-service

COPY scripts/run-prisma.mjs ./scripts/run-prisma.mjs
COPY backend/shared ./backend/shared
COPY backend/services/notification-service ./backend/services/notification-service
RUN npm run prisma:generate --workspace=notification-service

EXPOSE 5008
CMD ["npm", "run", "start", "--workspace=notification-service"]
