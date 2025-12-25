FROM node:22.14.0

WORKDIR /app

COPY package*.json ./

RUN npm install --legacy-peer-deps

COPY . .

EXPOSE 8080 80 9042

CMD [ "node","index.js" ]