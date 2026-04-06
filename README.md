# E-Commerce Microservices Platform

A fully functional microservices architecture for an e-commerce platform built with 5 distinct services:
- **API Gateway**: Node.js (Express)
- **User Service**: Python (Flask) with PostgreSQL
- **Product Service**: Node.js (Express) with MongoDB
- **Order Service**: Java (Spring Boot) with PostgreSQL
- **Payment Service**: Go (Gin) with in-memory storage

## Quick Start

### Prerequisites
- Docker and Docker Compose

### Running the Services
1. Clone or download the repository.
2. The root folder contains a `docker-compose.yml` and a `.env` file that configures all necessary environments.
3. Open a terminal in the root directory and run:
   ```bash
   docker-compose up --build
   ```
4. This command will launch two database containers (Postgres and Mongo) and the five microservices.

### Endpoints (via API Gateway on Port `8080`)
- **User Service:** 
  - `POST /api/register`
  - `POST /api/login`
- **Product Service:**
  - `GET /api/products`
  - `POST /api/products`
  - `PUT /api/products/:id`
  - `DELETE /api/products/:id`
- **Order Service:**
  - `GET /api/orders`
  - `POST /api/orders`
- **Payment Service:**
  - `POST /api/pay`

All requests directed at `/api/*` are dynamically routed by the API Gateway to their destination services.

## Local/Standalone Execution
Each service includes a `Dockerfile` and independent configuration logic. See each individual service's code for information on running them independently (e.g., using `npm install` for Node.js or `go run` for Go). The `.env` file lists the default environment variables expected by each service.
