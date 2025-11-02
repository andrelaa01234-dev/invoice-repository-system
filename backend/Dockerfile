# Backend Dockerfile
FROM node:20.19.0-alpine

WORKDIR /src

COPY package*.json ./
RUN npm install

COPY . .

# Generate Prisma client
RUN npx prisma generate

EXPOSE 8000

CMD ["npm", "run", "dev"]
