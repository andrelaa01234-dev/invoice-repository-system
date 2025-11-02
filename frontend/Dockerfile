# Frontend Dockerfile
FROM node:20.19.0-alpine

WORKDIR /src

COPY package*.json ./
RUN npm install

COPY . .

# Build the app
RUN npm run build

# Serve with a simple HTTP server
RUN npm install -g serve

EXPOSE 5173
CMD ["serve", "-s", "dist", "-l", "5173"]
