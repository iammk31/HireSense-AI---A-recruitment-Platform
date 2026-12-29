FROM node:22-alpine
RUN apk add --no-cache openssl

WORKDIR /app
COPY package*.json ./
COPY backend/shared/package.json ./backend/shared/
COPY backend/services/candidate-service/package.json ./backend/services/candidate-service/
RUN npm install --workspace=backend/shared --workspace=backend/services/candidate-service

COPY scripts/run-prisma.mjs ./scripts/run-prisma.mjs
COPY backend/shared ./backend/shared
COPY backend/services/candidate-service ./backend/services/candidate-service
RUN npm run prisma:generate --workspace=candidate-service

EXPOSE 5004
CMD ["npm", "run", "start", "--workspace=candidate-service"]
