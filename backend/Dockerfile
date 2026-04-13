
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

COPY prisma ./prisma

RUN npm install

# Generate Prisma client
RUN npx prisma generate

#  Copy other files from backend folder to container
COPY . .

RUN npm run build

EXPOSE 5000

CMD ["sh", "-c", "npx prisma migrate deploy && node dist/testdata.js && node dist/server.js"]