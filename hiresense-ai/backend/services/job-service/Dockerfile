FROM node:22-alpine
RUN apk add --no-cache openssl

WORKDIR /app
COPY package*.json ./
COPY backend/shared/package.json ./backend/shared/
COPY backend/services/job-service/package.json ./backend/services/job-service/
RUN npm install --workspace=backend/shared --workspace=backend/services/job-service

COPY scripts/run-prisma.mjs ./scripts/run-prisma.mjs
COPY backend/shared ./backend/shared
COPY backend/services/job-service ./backend/services/job-service
RUN npm run prisma:generate --workspace=job-service

EXPOSE 5003
CMD ["npm", "run", "start", "--workspace=job-service"]
