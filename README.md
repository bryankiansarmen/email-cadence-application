# Email Cadence Application

A monorepo application built with **Next.js**, **NestJS**, and **Temporal.io** (TypeScript SDK) for managing and executing email cadences.

## Features

-   **Monorepo Architecture**: Clean separation of concerns with `apps/web` (Next.js), `apps/api` (NestJS), and `apps/worker` (Temporal Worker).
-   **Cadence Management**: Create and edit email cadence steps (SEND_EMAIL, WAIT).
-   **Execution Engine**: Powered by Temporal.io for resilient workflow execution.
-   **Dynamic Updates**: Support for updating in-flight workflows via Temporal Signals.

## Technology Stack

-   **Frontend**: Next.js 14, React, Tailwind CSS, TanStack Query
-   **Backend**: NestJS (API)
-   **Workflow**: Temporal.io (TypeScript SDK)
-   **Language**: TypeScript

## Local Run Requirements

-   **Node.js**: v18.x or later
-   **Package Manager**: npm
-   **Temporal Server**: Ensure a Temporal server is running locally or accessible.
    -   You can run Temporal locally using the [Temporal CLI](https://docs.temporal.io/cli):
        ```bash
        temporal server start-dev
        ```
    -   Or via Docker Compose (see [Temporal Docker Compose](https://github.com/temporalio/docker-compose)).

## Configuration

The application uses the following default configurations (can be found/updated in the source code):

| Service | Host | Port |
| :--- | :--- | :--- |
| Next.js Frontend | `http://localhost:3000` | 3000 |
| NestJS API | `http://localhost:3001` | 3001 |
| Temporal Server | `localhost:7233` | 7233 |

**Temporal Setup Details:**
- **Namespace**: `default`
- **Task Queue**: `email-cadence-tasks`

## Getting Started

### 1. Install Dependencies

From the root of the monorepo:

```bash
npm install
```

### 2. Start Developing

Run all applications (Web, API, and Worker) concurrently:

```bash
npm run dev
```

Alternatively, you can start services individually:

```bash
# Start Next.js Frontend
npm run dev:web

# Start NestJS API
npm run dev:api

# Start Temporal Worker
npm run dev:worker
```

## API Example Calls

### Cadence Management

#### 1. Create a Cadence
`POST http://localhost:3001/cadences`
```json
{
  "name": "Welcome Flow",
  "steps": [
    { "id": "1", "type": "SEND_EMAIL", "subject": "Welcome", "body": "Hello there" },
    { "id": "2", "type": "WAIT", "seconds": 30 },
    { "id": "3", "type": "SEND_EMAIL", "subject": "Follow up", "body": "Checking in" }
  ]
}
```

#### 2. Get Cadence Definition
`GET http://localhost:3001/cadences/:id`

#### 3. Update Cadence Definition
`PUT http://localhost:3001/cadences/:id`
```json
{
  "name": "Updated Welcome Flow",
  "steps": [
    { "id": "1", "type": "SEND_EMAIL", "subject": "New Welcome", "body": "Welcome back!" },
    { "id": "2", "type": "WAIT", "seconds": 60 }
  ]
}
```

### Enrollment & Workflow Management

#### 1. Enroll a Contact
`POST http://localhost:3001/enrollments`
```json
{
  "cadenceId": "cad_123",
  "contactEmail": "user@example.com"
}
```

#### 2. Get Enrollment Status
`GET http://localhost:3001/enrollments/:id`

#### 3. Update In-Flight Workflow (Signaling)
`POST http://localhost:3001/enrollments/:id/update-cadence`
```json
{
  "steps": [
    { "id": "1", "type": "SEND_EMAIL", "subject": "Updated Welcome", "body": "Hello again" }
  ]
}
```