# Node.js Backend Engineering Roadmap

> **Goal:** Rebuild strong backend fundamentals using **TypeScript + Node.js + Express + PostgreSQL**, while developing a production-style backend project alongside the learning process.

---

# Progress Dashboard

## Overall Progress

- [ ] Phase 0 — TypeScript Foundation
- [ ] Phase 1 — Node.js Fundamentals
- [ ] Phase 2 — Async JavaScript & Node.js Runtime
- [ ] Phase 3 — HTTP & Networking Fundamentals
- [ ] Phase 4 — Express.js
- [ ] Phase 5 — Backend Architecture
- [ ] Phase 6 — PostgreSQL & Database Engineering
- [ ] Phase 7 — ORM / Database Integration
- [ ] Phase 8 — Authentication & Authorization
- [ ] Phase 9 — Validation, Errors & Security
- [ ] Phase 10 — Production Backend Concepts
- [ ] Phase 11 — Testing
- [ ] Phase 12 — Redis & Caching
- [ ] Phase 13 — Docker
- [ ] Phase 14 — CI/CD
- [ ] Phase 15 — Deployment & AWS
- [ ] Phase 16 — Backend Interview Revision
- [ ] Final Project Complete

---

# Learning Method

For every major concept, complete these four stages:

- [ ] **Understand** — I understand what problem this concept solves.
- [ ] **Implement** — I have implemented it myself.
- [ ] **Explain** — I can explain how/why it works without notes.
- [ ] **Apply** — I have used it appropriately in the project.

A topic is **NOT complete** simply because I have read or watched something about it.

---

# Primary Resources

## Documentation

- TypeScript Handbook
  - https://www.typescriptlang.org/docs/handbook/intro.html

- Node.js Learn
  - https://nodejs.org/en/learn

- Express Documentation
  - https://expressjs.com/

- MDN
  - https://developer.mozilla.org/

- PostgreSQL Documentation
  - https://www.postgresql.org/docs/

## Rule

Documentation → Experiment → Implement → Explain → Project

Use videos/articles only when the official documentation or experimentation does not make the concept clear.

---

# Project

## Placement Application Tracker API

Build one backend throughout this roadmap instead of creating multiple tutorial projects.

### Core Entities

#### User

- id
- name
- email
- passwordHash
- createdAt
- updatedAt

#### Company

- id
- name
- website
- description

#### Application

- id
- userId
- companyId
- role
- status
- appliedAt
- notes

#### Interview

- id
- applicationId
- round
- scheduledAt
- status
- notes

#### Task

- id
- userId
- applicationId
- title
- deadline
- status

---

# Phase 0 — TypeScript Foundation

## Goal

Learn enough TypeScript to use it naturally while developing the Node.js backend.

Do NOT attempt to master advanced TypeScript before starting Node.js.

---

## 0.1 Type System

- [ ] Primitive types
- [ ] Arrays
- [ ] Tuples
- [ ] Objects
- [ ] Function parameter types
- [ ] Function return types
- [ ] Optional parameters
- [ ] Default parameters

### I should understand

- [ ] Static typing
- [ ] Type inference
- [ ] Explicit vs inferred types
- [ ] Compile-time checking
- [ ] TypeScript does not exist at runtime

---

## 0.2 Type Aliases & Interfaces

- [ ] `type`
- [ ] `interface`
- [ ] Optional properties
- [ ] `readonly`
- [ ] Extending interfaces
- [ ] Intersection types

### Questions

- [ ] `type` vs `interface`
- [ ] When should I use each?
- [ ] What is structural typing?

---

## 0.3 Union Types & Narrowing

- [ ] Union types
- [ ] Literal types
- [ ] `typeof` narrowing
- [ ] `in` operator
- [ ] Discriminated unions

Example:

    type ApplicationStatus =
        | "APPLIED"
        | "OA"
        | "INTERVIEW"
        | "REJECTED"
        | "OFFER";

---

## 0.4 Special Types

Understand:

- [ ] `any`
- [ ] `unknown`
- [ ] `never`
- [ ] `void`
- [ ] `null`
- [ ] `undefined`

### Questions

- [ ] Why is `unknown` safer than `any`?
- [ ] When does `never` occur?

---

## 0.5 Generics

- [ ] Generic functions
- [ ] Generic interfaces
- [ ] Generic constraints

Example:

    interface ApiResponse<T> {
        success: boolean;
        data: T;
    }

---

## 0.6 Utility Types

Understand:

- [ ] `Partial<T>`
- [ ] `Required<T>`
- [ ] `Pick<T>`
- [ ] `Omit<T>`
- [ ] `Record<K, V>`
- [ ] `Readonly<T>`

---

## 0.7 TypeScript Tooling

- [ ] Install TypeScript
- [ ] Understand `tsc`
- [ ] Create `tsconfig.json`
- [ ] Understand `target`
- [ ] Understand `module`
- [ ] Understand `strict`
- [ ] Understand `rootDir`
- [ ] Understand `outDir`
- [ ] Understand source maps

---

## Phase 0 Completion Test

I can:

- [ ] Create interfaces for API entities
- [ ] Model states using union types
- [ ] Write generic functions
- [ ] Explain `any` vs `unknown`
- [ ] Explain compile-time vs runtime validation
- [ ] Configure a basic TypeScript Node project

---

# Phase 1 — Node.js Fundamentals

## Goal

Understand Node.js as a runtime instead of treating it as simply "JavaScript backend."

---

## 1.1 Node.js Runtime

Study:

- [ ] What Node.js is
- [ ] V8
- [ ] libuv
- [ ] Node.js runtime architecture
- [ ] Browser JS vs Node.js
- [ ] Global objects
- [ ] `process`

### Questions

- [ ] What exactly is Node.js?
- [ ] Is Node.js a programming language?
- [ ] What is V8 responsible for?
- [ ] What is libuv responsible for?
- [ ] Why is Node.js useful for backend development?

---

## 1.2 Modules

Understand:

- [ ] CommonJS
- [ ] ES Modules
- [ ] `require`
- [ ] `module.exports`
- [ ] `import`
- [ ] `export`
- [ ] `package.json` `"type"`

### Questions

- [ ] CommonJS vs ES Modules
- [ ] How does Node resolve modules?
- [ ] Why does Node have a module cache?

---

## 1.3 NPM

- [ ] `package.json`
- [ ] `package-lock.json`
- [ ] dependencies
- [ ] devDependencies
- [ ] npm scripts
- [ ] semantic versioning
- [ ] `node_modules`

Understand:

    ^1.2.3
    ~1.2.3
    1.2.3

---

## 1.4 Core Modules

Experiment with:

- [ ] `fs`
- [ ] `path`
- [ ] `os`
- [ ] `events`
- [ ] `crypto`

---

# Phase 2 — Async JavaScript & Node Runtime

## Goal

Develop a proper mental model of asynchronous execution in Node.js.

This phase is HIGH PRIORITY for interviews.

---

## 2.1 JavaScript Execution

Understand:

- [ ] Call Stack
- [ ] Heap
- [ ] Execution Context
- [ ] Synchronous execution

---

## 2.2 Async Programming

Revise:

- [ ] Callbacks
- [ ] Promises
- [ ] `async`
- [ ] `await`
- [ ] Promise chaining
- [ ] Error propagation
- [ ] `Promise.all`
- [ ] `Promise.allSettled`
- [ ] `Promise.race`
- [ ] `Promise.any`

---

## 2.3 Event Loop

Understand:

- [ ] Event Loop
- [ ] Event Loop phases
- [ ] Timers
- [ ] Poll
- [ ] Check
- [ ] Close callbacks
- [ ] Microtask queue
- [ ] Promise callbacks
- [ ] `process.nextTick`
- [ ] `setImmediate`
- [ ] `setTimeout`

### Experiments

Predict output BEFORE executing programs involving:

- [ ] `setTimeout`
- [ ] Promises
- [ ] `process.nextTick`
- [ ] `setImmediate`
- [ ] File I/O

---

## 2.4 libuv & Thread Pool

Understand:

- [ ] What libuv does
- [ ] Thread pool
- [ ] Default thread pool behavior
- [ ] Which operations use it
- [ ] OS asynchronous I/O

### Questions

- [ ] If JavaScript is single-threaded, how does Node handle concurrency?
- [ ] Is Node.js actually single-threaded?
- [ ] What happens when filesystem operations execute?
- [ ] What happens during network I/O?
- [ ] What can block the Event Loop?
- [ ] Why are CPU-heavy operations problematic?

---

## 2.5 Events

- [ ] `EventEmitter`
- [ ] `on`
- [ ] `emit`
- [ ] `once`
- [ ] removing listeners

Understand event-driven architecture.

---

## 2.6 Buffers & Streams

Understand:

- [ ] Buffer
- [ ] Streams
- [ ] Readable streams
- [ ] Writable streams
- [ ] Duplex streams
- [ ] Transform streams
- [ ] `pipe`
- [ ] Backpressure

### Question

- [ ] Why stream a 5 GB file instead of loading it entirely into memory?

---

# Phase 3 — HTTP & Networking

## Goal

Understand what Express abstracts away.

---

## 3.1 HTTP Fundamentals

Revise:

- [ ] HTTP request
- [ ] HTTP response
- [ ] Methods
- [ ] Headers
- [ ] Body
- [ ] Query parameters
- [ ] Path parameters
- [ ] Status codes

Methods:

- [ ] GET
- [ ] POST
- [ ] PUT
- [ ] PATCH
- [ ] DELETE

---

## 3.2 Important Status Codes

Understand when to use:

- [ ] 200
- [ ] 201
- [ ] 204
- [ ] 400
- [ ] 401
- [ ] 403
- [ ] 404
- [ ] 409
- [ ] 422
- [ ] 429
- [ ] 500
- [ ] 502
- [ ] 503

---

## 3.3 Raw Node HTTP Server

Build WITHOUT Express:

- [ ] HTTP server
- [ ] Basic routing
- [ ] Parse URL
- [ ] Parse query parameters
- [ ] Read request body
- [ ] Return JSON
- [ ] Handle errors

Implement:

    GET    /users
    GET    /users/:id
    POST   /users
    DELETE /users/:id

---

## 3.4 Networking Mental Model

Understand:

    Client
       ↓
    DNS
       ↓
    TCP Connection
       ↓
    HTTP Request
       ↓
    Node.js Server
       ↓
    Application
       ↓
    Database
       ↓
    HTTP Response

Questions:

- [ ] What happens when I enter a URL?
- [ ] TCP vs HTTP
- [ ] What is a port?
- [ ] What does `localhost:3000` mean?
- [ ] HTTP vs HTTPS
- [ ] What does TLS provide?

---

# Phase 4 — Express.js

## Goal

Understand Express as an HTTP application framework.

---

## 4.1 Express Basics

- [ ] Create application
- [ ] Start server
- [ ] Routing
- [ ] Request object
- [ ] Response object

---

## 4.2 Router

- [ ] `express.Router`
- [ ] Route grouping
- [ ] Route parameters
- [ ] Query parameters

---

## 4.3 Middleware

HIGH PRIORITY.

Understand:

    Request
       ↓
    Middleware
       ↓
    Middleware
       ↓
    Controller
       ↓
    Response

Learn:

- [ ] Application middleware
- [ ] Router middleware
- [ ] Custom middleware
- [ ] Error middleware
- [ ] Third-party middleware

### Implement

- [ ] Request logger
- [ ] Authentication middleware
- [ ] Validation middleware
- [ ] Error handler

### Questions

- [ ] What is middleware?
- [ ] What does `next()` do?
- [ ] What happens if `next()` isn't called?
- [ ] Middleware execution order?

---

# Phase 5 — Backend Architecture

## Goal

Stop putting the entire application inside route handlers.

---

## Structure

    src/
    ├── config/
    ├── controllers/
    ├── routes/
    ├── services/
    ├── repositories/
    ├── middleware/
    ├── models/
    ├── types/
    ├── utils/
    ├── app.ts
    └── server.ts

---

## Understand Responsibilities

### Route

    URL → handler

- [ ] Understand routing responsibility

### Controller

    HTTP → application

- [ ] Parse request
- [ ] Call service
- [ ] Generate response

### Service

    Business Logic

- [ ] Business rules
- [ ] Orchestration

### Repository

    Application → Database

- [ ] Data access
- [ ] Queries

---

## Architecture Questions

- [ ] Why shouldn't controllers contain SQL?
- [ ] Why shouldn't routes contain business logic?
- [ ] Why use services?
- [ ] Why use repositories?
- [ ] Is repository-per-screen/resource always appropriate?
- [ ] Where should business rules live?

---

# Phase 6 — PostgreSQL

## Goal

Develop strong relational database fundamentals.

---

## 6.1 SQL

- [ ] CREATE
- [ ] SELECT
- [ ] INSERT
- [ ] UPDATE
- [ ] DELETE

---

## 6.2 Filtering

- [ ] WHERE
- [ ] AND
- [ ] OR
- [ ] IN
- [ ] BETWEEN
- [ ] LIKE

---

## 6.3 Relationships

- [ ] One-to-One
- [ ] One-to-Many
- [ ] Many-to-Many
- [ ] Foreign Keys

---

## 6.4 JOIN

- [ ] INNER JOIN
- [ ] LEFT JOIN
- [ ] RIGHT JOIN
- [ ] Self Join

---

## 6.5 Aggregation

- [ ] COUNT
- [ ] SUM
- [ ] AVG
- [ ] MIN
- [ ] MAX
- [ ] GROUP BY
- [ ] HAVING

---

## 6.6 Indexes

Understand:

- [ ] Index
- [ ] B-Tree basics
- [ ] Index lookup
- [ ] Composite indexes
- [ ] Index selectivity
- [ ] Cost of indexes

Questions:

- [ ] Why don't we index every column?
- [ ] How can an index improve SELECT but hurt INSERT?
- [ ] Why does column order matter in composite indexes?

---

## 6.7 Transactions

Understand ACID:

- [ ] Atomicity
- [ ] Consistency
- [ ] Isolation
- [ ] Durability

Learn:

- [ ] BEGIN
- [ ] COMMIT
- [ ] ROLLBACK

Understand:

- [ ] Dirty reads
- [ ] Non-repeatable reads
- [ ] Phantom reads
- [ ] Isolation levels

---

# Phase 7 — Node + PostgreSQL

## Goal

Connect the application architecture to a real database.

---

## Learn

- [ ] Database connection
- [ ] Connection pool
- [ ] Queries
- [ ] Parameterized queries
- [ ] SQL injection prevention
- [ ] Migrations
- [ ] Transactions from application code

---

## ORM

Choose:

- [ ] Prisma
OR
- [ ] Drizzle

Understand:

- [ ] Schema
- [ ] Models
- [ ] Migrations
- [ ] Relations
- [ ] CRUD
- [ ] Transactions

### Important

I should still be able to explain the SQL generated conceptually.

---

# Phase 8 — Authentication & Authorization

## 8.1 Password Security

- [ ] Hashing
- [ ] Salt
- [ ] bcrypt / Argon2
- [ ] Why passwords aren't encrypted

---

## 8.2 Authentication APIs

Implement:

    POST /auth/register
    POST /auth/login
    POST /auth/refresh
    POST /auth/logout
    GET  /users/me

---

## 8.3 JWT

Understand:

    Header.Payload.Signature

Learn:

- [ ] Signing
- [ ] Verification
- [ ] Expiration
- [ ] Claims
- [ ] Access token
- [ ] Refresh token

Questions:

- [ ] JWT vs session
- [ ] Why short-lived access tokens?
- [ ] Why refresh tokens?
- [ ] Can JWTs be revoked?
- [ ] Should sensitive information be stored inside JWTs?

---

## 8.4 Cookies

Understand:

- [ ] HttpOnly
- [ ] Secure
- [ ] SameSite
- [ ] Domain
- [ ] Path
- [ ] Expiration

---

## 8.5 Authorization

Implement:

- [ ] Authentication middleware
- [ ] User roles
- [ ] RBAC
- [ ] Resource ownership

Understand:

    Authentication
        "Who are you?"

    Authorization
        "What are you allowed to do?"

---

# Phase 9 — Validation, Errors & Security

## 9.1 Runtime Validation

Use:

- [ ] Zod

Validate:

- [ ] Body
- [ ] Params
- [ ] Query

Understand:

    External Input
          ↓
    Runtime Validation
          ↓
    TypeScript Application

---

## 9.2 Error Handling

Implement:

- [ ] Custom error classes
- [ ] Central error handler
- [ ] 404 handler
- [ ] Async error propagation
- [ ] Consistent API error format

Example:

    {
        "success": false,
        "error": {
            "code": "APPLICATION_NOT_FOUND",
            "message": "Application not found"
        }
    }

---

## 9.3 Security

Understand:

- [ ] CORS
- [ ] CSRF
- [ ] XSS
- [ ] SQL Injection
- [ ] Brute-force attacks
- [ ] Rate limiting
- [ ] Secure headers
- [ ] Secret management

---

# Phase 10 — Production Backend Engineering

## Pagination

- [ ] Offset pagination
- [ ] Cursor pagination

Questions:

- [ ] Offset vs cursor pagination
- [ ] Why can large OFFSET queries become expensive?

---

## Filtering

Implement:

    GET /applications?status=INTERVIEW

- [ ] Filtering

---

## Sorting

Implement:

    GET /applications?sort=appliedAt&order=desc

- [ ] Sorting

---

## Search

- [ ] Basic search
- [ ] Database search considerations

---

## Logging

Understand:

- [ ] Structured logging
- [ ] Log levels
- [ ] Request IDs

Levels:

    DEBUG
    INFO
    WARN
    ERROR

---

## Configuration

Understand:

- [ ] `.env`
- [ ] Development configuration
- [ ] Production configuration
- [ ] Secret management

---

## Graceful Shutdown

Understand:

    SIGTERM
       ↓
    Stop accepting requests
       ↓
    Finish active requests
       ↓
    Close database connections
       ↓
    Exit

- [ ] Implement graceful shutdown

---

# Phase 11 — Testing

## Unit Testing

- [ ] Test services
- [ ] Mock dependencies
- [ ] Test business rules

## Integration Testing

- [ ] Test API endpoints
- [ ] Test database interactions

## Understand

- [ ] Unit vs Integration vs E2E
- [ ] Mocking
- [ ] Test isolation
- [ ] Test database

---

# Phase 12 — Redis & Caching

## Redis Fundamentals

- [ ] Key-value storage
- [ ] TTL
- [ ] Expiration
- [ ] Redis data structures

---

## Caching

Understand:

    Request
       ↓
    Redis
     ↓   ↓
    HIT  MISS
     ↓    ↓
           Database

Implement:

- [ ] Cache application statistics
- [ ] TTL
- [ ] Cache invalidation

Questions:

- [ ] What should be cached?
- [ ] What shouldn't be cached?
- [ ] What is cache invalidation?
- [ ] Cache-aside pattern?

---

## Rate Limiting

- [ ] Implement API rate limiting
- [ ] Understand distributed rate limiting

---

# Phase 13 — Docker

## Docker Fundamentals

Revise:

- [ ] Image
- [ ] Container
- [ ] Dockerfile
- [ ] Layer
- [ ] Volume
- [ ] Network
- [ ] Registry

---

## Dockerize Backend

- [ ] Create Dockerfile
- [ ] `.dockerignore`
- [ ] Multi-stage build
- [ ] Production image
- [ ] Environment variables

---

## Docker Compose

Run:

    Backend
       +
    PostgreSQL
       +
    Redis

- [ ] `docker-compose.yml`
- [ ] Service networking
- [ ] Volumes
- [ ] Environment configuration
- [ ] Health checks

---

# Phase 14 — CI/CD

## CI Pipeline

Implement:

    Push
      ↓
    Install
      ↓
    Lint
      ↓
    Test
      ↓
    Build
      ↓
    Docker Image

- [ ] GitHub Actions or Jenkins
- [ ] Automated testing
- [ ] Automated build
- [ ] Docker image creation

---

# Phase 15 — Deployment

## Deploy Backend

Target architecture:

    Internet
       ↓
    Reverse Proxy / Load Balancer
       ↓
    Node Application
       ↓
    PostgreSQL
       ↓
    Redis

---

## AWS

Understand/use:

- [ ] EC2
- [ ] Security Groups
- [ ] RDS
- [ ] S3 where applicable
- [ ] IAM basics
- [ ] Environment secrets
- [ ] HTTPS
- [ ] Domain/DNS basics

---

# Phase 16 — Backend Interview Revision

## Node.js

I can explain:

- [ ] Node.js architecture
- [ ] Event Loop
- [ ] libuv
- [ ] Thread Pool
- [ ] Async I/O
- [ ] `process.nextTick`
- [ ] `setImmediate`
- [ ] Streams
- [ ] Buffers
- [ ] EventEmitter

---

## JavaScript / TypeScript

- [ ] Promise
- [ ] async/await
- [ ] Closure
- [ ] Event Loop
- [ ] Type inference
- [ ] Interface vs type
- [ ] Generics
- [ ] `any` vs `unknown`
- [ ] Compile-time vs runtime typing

---

## HTTP

- [ ] HTTP methods
- [ ] Status codes
- [ ] Headers
- [ ] Cookies
- [ ] HTTPS
- [ ] REST
- [ ] Idempotency

---

## Database

- [ ] Indexes
- [ ] JOIN
- [ ] Transactions
- [ ] ACID
- [ ] Isolation
- [ ] Connection pooling
- [ ] SQL injection
- [ ] N+1 queries

---

## Authentication

- [ ] Authentication vs Authorization
- [ ] JWT
- [ ] Session
- [ ] Cookies
- [ ] Access tokens
- [ ] Refresh tokens
- [ ] Password hashing
- [ ] RBAC

---

## Scalability

I can discuss:

- [ ] Vertical scaling
- [ ] Horizontal scaling
- [ ] Stateless servers
- [ ] Load balancing
- [ ] Caching
- [ ] Database bottlenecks
- [ ] Rate limiting
- [ ] Queues
- [ ] Replication basics

---
