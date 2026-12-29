FROM node:22-alpine
RUN apk add --no-cache openssl tesseract-ocr tesseract-ocr-data-eng poppler-utils

WORKDIR /app
COPY package*.json ./
COPY backend/shared/package.json ./backend/shared/
COPY ai/shared/package.json ./ai/shared/
COPY ai/services/ai-resume-service/package.json ./ai/services/ai-resume-service/
RUN npm install --workspace=backend/shared --workspace=ai/shared --workspace=ai/services/ai-resume-service

COPY scripts/run-prisma.mjs ./scripts/run-prisma.mjs
COPY backend/shared ./backend/shared
COPY ai/shared ./ai/shared
COPY ai/services/ai-resume-service ./ai/services/ai-resume-service
RUN npm run prisma:generate --workspace=ai-resume-service

EXPOSE 5005
CMD ["npm", "run", "start", "--workspace=ai-resume-service"]
