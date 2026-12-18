# Airbnb Microservices Project

A learning-oriented hotel booking system built as a set of independent backend services. The project explores how authentication, hotel inventory, bookings, distributed locking, queues, and email notifications can work together in a microservices-style architecture.

> This repository is a work in progress and is best viewed as a backend engineering learning project rather than a production-ready Airbnb clone.

## What This Project Includes

- **User authentication service** written in Go
- **Hotel service** written in Express and TypeScript
- **Booking service** written in Express, TypeScript, Prisma, MySQL, and Redis
- **Notification service** for queue-based email delivery
- **BullMQ and Redis** for asynchronous job processing
- **Zod validation**, Winston logging, and correlation middleware
- **MySQL** for hotel and booking persistence

## Architecture

```text
                         ┌──────────────────────┐
                         │  Auth Service (Go)   │
                         │  Signup / ping       │
                         └──────────────────────┘

┌────────────────────┐   ┌──────────────────────┐   ┌──────────────────────┐
│  Hotel Service     │   │  Booking Service     │   │ Notification Service │
│  Hotels and rooms  │   │  Create / confirm    │   │ Redis worker / email │
│  Express + MySQL   │   │  Prisma + Redis      │   │ BullMQ + Mailer      │
└────────────────────┘   └──────────────────────┘   └──────────────────────┘
                                      │
                                      ▼
                              ┌────────────────┐
                              │ Redis + MySQL  │
                              └────────────────┘
```

The hotel, booking, and notification services communicate through REST endpoints and a Redis-backed queue. Redis is also used by the booking service to prevent concurrent operations on the same hotel and user combination.

## Repository Structure

```text
Airbnb/
├── AuthService/
│   └── Go authentication service
├── Hotel_service/
│   └── Express-Typescript-Starter-Project/
│       └── Hotel and room management API
├── Hotel_Booking/
│   └── Project_Templatee/Express-Typescript-Starter-Project/
│       └── Booking API with Prisma and Redis locking
└── Notification-services/
    └── Project_Templatee/Express-Typescript-Starter-Project/
        └── BullMQ email notification worker
```

## Main Features

### Hotel Management

- Create hotels
- Fetch one hotel by ID
- List all hotels
- Soft delete hotels
- Store hotel names, addresses, locations, ratings, and rating counts

### Hotel Booking

- Create a booking
- Generate an idempotency key
- Acquire a Redis lock before booking
- Prevent repeated finalization of the same booking
- Confirm a booking through its idempotency key
- Store booking status as `PENDING`, `CONFIRMED`, or `CANCELLED`

### Email Notifications

- Add notification jobs to a Redis queue
- Process jobs with a BullMQ worker
- Render Handlebars email templates
- Send emails through a configured SMTP provider

### Authentication

- Go HTTP server using Chi
- `/ping` health route
- `/signup` registration route

The authentication service currently contains the service and repository structure, but user persistence and password handling are still in a stub/demo state.

## Tech Stack

| Area | Technology |
|---|---|
| Auth API | Go, Chi |
| Hotel API | Node.js, Express, TypeScript, Sequelize, MySQL |
| Booking API | Node.js, Express, TypeScript, Prisma, MySQL |
| Notifications | Express, TypeScript, BullMQ, Redis, Nodemailer |
| Validation | Zod |
| Logging | Winston |
| Locking / queues | Redis, Redlock |

## Prerequisites

Install the following tools before starting:

- Go 1.23 or newer
- Node.js 18 or newer
- npm
- MySQL
- Redis
- An SMTP account, such as Gmail with an app password

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/chitrapandey8/Airbnb.git
cd Airbnb
```

### 2. Start MySQL and Redis

Make sure MySQL and Redis are running locally, or update the environment variables to point to hosted instances.

For a local Redis instance, the default address is:

```text
redis://localhost:6379
```

### 3. Configure the Hotel Service

```bash
cd Hotel_service/Express-Typescript-Starter-Project
npm install
```

Create a `.env` file:

```env
PORT=3001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=hotel_service
```

Run database migrations and start the server:

```bash
npm run migrate
npm run dev
```

The hotel API will be available at `http://localhost:3001`.

### 4. Configure the Booking Service

```bash
cd ../../Hotel_Booking/Project_Templatee/Express-Typescript-Starter-Project
npm install
```

Create a `.env` file:

```env
PORT=3002
REDIS_SERVER_URL=redis://localhost:6379
LOCK_TTL=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=hotel_booking
```

Generate and apply the Prisma schema as needed:

```bash
npx prisma generate
npx prisma migrate dev
npm run dev
```

The booking API will be available at `http://localhost:3002`.

### 5. Configure the Notification Service

```bash
cd ../../../Notification-services/Project_Templatee/Express-Typescript-Starter-Project
npm install
```

Create a `.env` file:

```env
PORT=3003
REDIS_HOST=localhost
REDIS_PORT=6379
MAIL_USER=your_email@example.com
MAIL_PASSWORD=your_app_password
```

Start the notification worker and API:

```bash
npm run dev
```

The notification service will run at `http://localhost:3003`.

### 6. Start the Authentication Service

```bash
cd ../../../AuthService
go run .
```

By default, the Go server listens on `:8080`. Set `PORT` in `AuthService/.env` if needed.

## API Overview

### Hotel Service

Base URL: `http://localhost:3001/api/v1`

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/ping/health` | Health check |
| `POST` | `/hotels` | Create a hotel |
| `GET` | `/hotels` | List hotels |
| `GET` | `/hotels/:id` | Get a hotel |
| `DELETE` | `/hotels/:id` | Soft delete a hotel |

Example hotel payload:

```json
{
  "name": "Sea View Hotel",
  "address": "12 Beach Road",
  "location": "Goa",
  "rating": 4.5,
  "rating_count": 120
}
```

### Booking Service

Base URL: `http://localhost:3002/api/v1`

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/ping/health` | Health check |
| `POST` | `/book` | Create a booking |
| `POST` | `/book/confirm/:idempotencyKey` | Confirm a booking |

Example booking payload:

```json
{
  "userId": 101,
  "hotelId": 25,
  "totalGuests": 3,
  "bookingAmount": 7500
}
```

### Authentication Service

Base URL: `http://localhost:8080`

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/ping` | Health check |
| `POST` | `/signup` | Registration endpoint |

### Notification Service

Base URL: `http://localhost:3003/api/v1`

The notification service creates a BullMQ email worker at startup. The `welcome` template is available under `src/Templates/mailers`.

## Development Notes

- Keep ports unique when running every service locally.
- Run MySQL migrations or Prisma migrations before starting dependent services.
- Redis must be running before booking or notification jobs are used.
- SMTP credentials should always be kept in `.env`, never committed to Git.
- `.env` files contain local configuration and should be excluded from version control.
- The booking and notification services automatically register sample jobs or requests during startup in their current demo state.

## Current Limitations

- Authentication persistence is not fully implemented.
- There is no frontend or complete API gateway.
- Inter-service API contracts are still evolving.
- Payment processing is not included.
- The repository may contain starter-template code and TODOs.
- Some startup behavior is designed for demonstrations and may send sample emails or jobs.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make a focused, tested change.
4. Open a pull request with a short explanation of the changes.

## License

No license has been declared for this repository. If this project is intended for public distribution or reuse, add a suitable `LICENSE` file before publishing.
