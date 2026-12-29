FROM node:22-alpine
RUN apk add --no-cache openssl

WORKDIR /app
COPY package*.json ./
COPY backend/shared/package.json ./backend/shared/
COPY backend/services/company-service/package.json ./backend/services/company-service/
RUN npm install --workspace=backend/shared --workspace=backend/services/company-service

COPY scripts/run-prisma.mjs ./scripts/run-prisma.mjs
COPY backend/shared ./backend/shared
COPY backend/services/company-service ./backend/services/company-service
RUN npm run prisma:generate --workspace=company-service

EXPOSE 5002
CMD ["npm", "run", "start", "--workspace=company-service"]
