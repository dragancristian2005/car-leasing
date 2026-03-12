# Car Dealership Portal

A full-stack portal for a car dealership where customers can:
- browse cars and place buy/lease requests;
- create appointments (service, consultation, etc.);
- manage their account and bookings.

The platform also includes an admin interface for managing inventory and operations.

## Tech stack

- **Frontend:** Angular workspace with 2 apps
	- `customer-client`
	- `admin-client`
- **Backend:** Spring Boot microservices (Java 21)
- **Database:** PostgreSQL
- **Gateway:** Spring Cloud Gateway

## Project structure

- `frontend/` – Angular applications + shared library
- `backend/` – Spring Boot microservices
	- `api-gateway` (port `8080`)
	- `auth-service` (port `8081`)
	- `inventory-service` (port `8082`)
	- `appointment-service` (port `8083`)

## Prerequisites

- Java 21
- Maven (or use each module's `mvnw` wrapper)
- Node.js + npm
- PostgreSQL
- Docker + Docker Compose (for containerized run)

## Environment variables

Backend services expect:

- `DB_URL` (example: `jdbc:postgresql://localhost:5432/car-leasing`)
- `DB_USER`
- `DB_PASS`
- `JWT_SECRET`

## Run locally

### 1) Start PostgreSQL

Create a database (example name): `car-leasing`.

### 2) Start backend services

From `backend/`, run each service in a separate terminal:

- `./mvnw -pl auth-service spring-boot:run`
- `./mvnw -pl inventory-service spring-boot:run`
- `./mvnw -pl appointment-service spring-boot:run`
- `./mvnw -pl api-gateway spring-boot:run`

The frontend communicates through the gateway at `http://localhost:8080`.

### 3) Start frontend apps

From `frontend/`:

- Customer app: `npm install && npx ng serve customer-client`
- Admin app: `npx ng serve admin-client`

Default dev URLs:
- Customer: `http://localhost:4200`
- Admin: `http://localhost:4201` (or next free port)

## Run everything with Docker Compose

From repository root:

- Start all services: `docker compose up -d --build`
- Check running containers: `docker compose ps`
- View logs: `docker compose logs -f`
- Stop all services: `docker compose down`
- Stop and remove DB volume: `docker compose down -v`

Notes:
- First start can take a few minutes (images are built).
- Containers include default DB/JWT settings from `docker-compose.yml`.

Exposed URLs:
- Customer frontend: `http://localhost:4200`
- Admin frontend: `http://localhost:4201`
- API Gateway: `http://localhost:8080`

## Notes

- API routes are exposed via gateway:
	- `/api/auth/**`
	- `/api/inventory/**`
	- `/api/appointment/**`
- JPA is configured with `ddl-auto: update` in services.
