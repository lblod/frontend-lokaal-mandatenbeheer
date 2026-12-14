FROM madnificent/ember:5.12.0-node_18 AS builder

LABEL maintainer="info@redpencil.io"

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN ember build --environment production

FROM semtech/static-file-service:0.3.1

COPY --from=builder /app/dist /data
