# Todo REST API

## 1. Project Overview

This project is a Todo REST API developed using Node.js and Express.js as part of the API Programming course.

The API allows users to create, retrieve, update, filter, and delete Todo items using HTTP requests.

Each Todo item contains a unique ID, title, description, state, due date, creation timestamp, and update timestamp.

The purpose of this project is to understand REST API development, CRUD operations, request handling, input validation, and error handling.

## 2. Technologies Used

The following technologies and tools were used:

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Web framework used to build the REST API.
- **UUID** – Generates unique identifiers for Todo items.
- **REST Client** – Used to send HTTP requests and test API endpoints.
- **Visual Studio Code** – Code editor used for development.
- **Git** – Version control system.
- **GitHub** – Used to host the project repository.

## 3. Installation

### Requirements

Make sure the following are installed:

- Node.js
- npm (Node Package Manager)
- Visual Studio Code (recommended)

### Clone the repository

```bash
git clone https://github.com/ghanendrakathet9-coder/todo-api.git
```

### Navigate to the project folder

```bash
cd todo-api
```

### Install dependencies

```bash
npm install
```

This installs the dependencies required to run the application.

## 4. Running the Application

Start the server using:

```bash
node app.js
```

If the server starts successfully, the terminal displays:

```text
Server running at http://localhost:3000
```

The API is available at:

http://localhost:3000

## 5. Todo Data Structure

Each Todo item contains the following properties:

| Property | Description |
|---|---|
| `id` | Unique identifier generated using UUID |
| `title` | Required title of the Todo |
| `description` | Optional description of the Todo |
| `state` | Current status: `todo`, `doing`, or `done` |
| `dueDate` | Optional due date in `YYYY-MM-DD` format |
| `createdAt` | Date and time when the Todo was created |
| `updatedAt` | Date and time when the Todo was last updated |

### Default values

- The default state is `todo`.
- The default description is an empty string.
- The default due date is `null`.
- Both timestamps are generated when a Todo is created.

## 6. API Endpoints

The API provides the following endpoints:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Returns a welcome message |
| POST | `/todos` | Creates a new Todo |
| GET | `/todos` | Retrieves all Todos |
| GET | `/todos?state=todo` | Filters Todos by state |
| GET | `/todos/:id` | Retrieves a Todo by ID |
| PUT | `/todos/:id` | Updates an existing Todo |
| DELETE | `/todos/:id` | Deletes a Todo by ID |

### 6.1 Welcome Endpoint

**GET** `/`

Returns a welcome message when accessing the API root.

### 6.2 Create a Todo

**POST** `/todos`

Creates a new Todo item.

Example request body:

```json
{
  "title": "Learn Node.js",
  "description": "Understand Express and REST APIs",
  "state": "doing",
  "dueDate": "2026-12-20"
}
```

The API generates a unique ID and timestamps automatically.

Returns HTTP status `201 Created` when the Todo is successfully created.

### 6.3 Retrieve All Todos

**GET** `/todos`

Returns all Todo items stored in the application.

### 6.4 Filter Todos by State

**GET** `/todos?state=doing`

Returns only Todo items that match the specified state.

The supported states are:

- `todo`
- `doing`
- `done`

If an invalid state is provided, the API returns HTTP status `400 Bad Request`.

### 6.5 Retrieve a Single Todo

**GET** `/todos/:id`

Retrieves a specific Todo using its unique ID.

If the requested Todo does not exist, the API returns HTTP status `404 Not Found`.

### 6.6 Update a Todo

**PUT** `/todos/:id`

Updates an existing Todo item.

Example request body:

```json
{
  "state": "done"
}
```

The API supports partial updates, which means individual fields can be updated without replacing the entire Todo object.

The API validates the updated values and automatically changes the `updatedAt` timestamp.

Returns HTTP status `200 OK` when the update is successful.

### 6.7 Delete a Todo

**DELETE** `/todos/:id`

Deletes a Todo item using its unique ID.

If the Todo exists, it is removed from the array and the API returns a success message.

If the Todo does not exist, the API returns HTTP status `404 Not Found`.

## 7. Input Validation and Error Handling

Input validation is implemented to ensure that the API receives valid data.

The following validations are included:

- Title is required and must be a non-empty string.
- Description must be a string when provided.
- State must be one of the allowed values: `todo`, `doing`, or `done`.
- Due date must use the `YYYY-MM-DD` format and represent a valid date.
- Update requests can only contain allowed fields.
- Empty update requests are rejected.
- Request bodies must be valid JSON objects.
- Malformed JSON requests are handled with an error response.
- Requests for nonexistent Todo IDs return an appropriate error response.

### HTTP Status Codes

| Status Code |