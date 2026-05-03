FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --production
COPY dist ./dist
EXPOSE 3000
CMD ["node", "dist/main.js"]
