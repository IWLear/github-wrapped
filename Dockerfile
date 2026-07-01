FROM node:20-alpine
WORKDIR /app

COPY package.json ./
COPY client/package.json ./client/package.json
COPY server/package.json ./server/package.json
COPY shared ./shared

RUN npm install

COPY client ./client
COPY server ./server
COPY tsconfig.json ./tsconfig.json

RUN npm run build

EXPOSE 3000 5173

CMD ["npm", "run", "dev"]
