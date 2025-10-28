FROM node:20-slim

WORKDIR /app
COPY package.json pnpm-lock.yaml* package-lock.json* yarn.lock* ./
RUN npm ci || yarn install || pnpm i

COPY . .
ENV NODE_ENV=production
RUN npm run migrate

EXPOSE 8080
CMD ["npm", "start"]
