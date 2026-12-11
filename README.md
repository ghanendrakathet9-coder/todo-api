# Todo REST API

## 1. Project Overview

This project is a Todo REST API developed using Node.js and Express.js as part of the API Programming course.

The API allows users to create, retrieve, update, filter, and delete Todo items using HTTP requests.

Each Todo item contains a unique ID, title, description, state, due date, creation timestamp, and update timestamp.

The project focuses on REST API development, CRUD operations, input validation, error handling, code organisation, unit testing, and integration testing.

## 2. Technologies Used

The following technologies and tools were used:

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Web framework used to build the REST API.
- **UUID** – Generates unique identifiers for Todo items.
- **Supertest** – Used for testing HTTP endpoints.
- **Node.js Test Runner (`node:test`)** – Used to execute automated tests.
- **Node.js Assert (`node:assert/strict`)** – Used to verify expected test results.
- **Visual Studio Code** – Code editor used for development.
- **Git** – Version control system.
- **GitHub** – Used to host the project repository.

## 3. Project Structure

The project is organised into separate folders to improve maintainability, readability, and testability.

```text
todo-api/
├── app.js
├── server.js
├── routes/
│   └── todoRoutes.js
├── services/
│   └── todoService.js
├── utils/
│   └── validators.js
├── tests/
│   ├── unit/
│   │   ├── validators.test.js
│   │   └── todoService.test.js
│   └── integration/
│       └── todoRoutes.test.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

### Main Components

- **app.js** – Configures the Express application, middleware, and routes.
- **server.js** – Starts the API server.
- **routes/todoRoutes.js** – Defines the Todo REST API endpoints and handles HTTP requests.
- **services/todoService.js** – Contains the business logic for Todo operations.
- **utils/validators.js** – Contains reusable input validation functions.
- **tests/unit/** – Contains unit tests for the service and validation functions.
- **tests/integration/** – Contains