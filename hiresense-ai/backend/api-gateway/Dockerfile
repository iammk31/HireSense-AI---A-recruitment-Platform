FROM node:22-alpine

WORKDIR /app
COPY package*.json ./
COPY backend/shared/package.json ./backend/shared/
COPY backend/api-gateway/package.json ./backend/api-gateway/
RUN npm install --workspace=backend/shared --workspace=backend/api-gateway

COPY backend/shared ./backend/shared
COPY backend/api-gateway ./backend/api-gateway

EXPOSE 5000
CMD ["npm", "run", "start", "--workspace=api-gateway"]
