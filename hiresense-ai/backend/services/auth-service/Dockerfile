FROM node:22-alpine
RUN apk add --no-cache openssl

WORKDIR /app
COPY package*.json ./
COPY backend/shared/package.json ./backend/shared/
COPY backend/services/auth-service/package.json ./backend/services/auth-service/
RUN npm install --workspace=backend/shared --workspace=backend/services/auth-service

COPY scripts/run-prisma.mjs ./scripts/run-prisma.mjs
COPY backend/shared ./backend/shared
COPY backend/services/auth-service ./backend/services/auth-service
RUN npm run prisma:generate --workspace=auth-service

EXPOSE 5001
CMD ["npm", "run", "start", "--workspace=auth-service"]
