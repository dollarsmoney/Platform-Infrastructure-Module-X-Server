FROM golang:1.20-alpine AS builder

WORKDIR /app

COPY . .
RUN go mod tidy
RUN go build -o payment-service main.go

FROM alpine:latest
WORKDIR /root/
COPY --from=builder /app/payment-service .

EXPOSE 8082

CMD ["./payment-service"]
