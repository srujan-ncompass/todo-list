FROM node:24-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --no-fund --no-audit
COPY --chown=node:node . .
RUN chown node:node /app
USER node
EXPOSE 3000
CMD ["npm", "run", "start:dev"]
