FROM mcr.microsoft.com/playwright:v1.58.2-jammy

WORKDIR /workspace

COPY package*.json ./
RUN npm install --no-audit --no-fund

COPY . .

RUN npx playwright install --with-deps chromium

ENV CI=true
