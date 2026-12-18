# CRUD Backend

A RESTful CRUD backend for user management, built with **Node.js, Express and MongoDB**. It comes with a simple HTML/CSS/JavaScript frontend to create, view, update and delete users.

## Features

- Create a new user (name, email, age)
- Duplicate email check, so the same email cannot be registered twice
- View all registered users as cards
- Update an existing user by ID
- Delete a user by ID
- Error handling with proper HTTP status codes
- MVC-style project structure (routes, controllers, models)

## Tech Stack

| Layer     | Technology                       |
| --------- | -------------------------------- |
| Runtime   | Node.js (ES Modules)             |
| Framework | Express.js 5                     |
| Database  | MongoDB with Mongoose            |
| Frontend  | HTML, CSS, Vanilla JavaScript    |
| Other     | dotenv, method-override, nodemon |

## Project Structure

```
crud-backend/
├── controllers/
│   └── userController.js   # Logic for create, read, update, delete
├── model/
│   └── userModel.js        # Mongoose user schema
├── routes/
│   └── userRoutes.js       # API and page routes
├── public/
│   └── css/style.css       # Styling
├── views/
│   ├── index.html          # Home page (create user)
│   ├── viewUsers.html      # List of all users
│   └── updateUser.html     # Update user form
├── index.js                # App entry point
├── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- MongoDB running locally, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) connection string

### Installation

1. Download or clone this repository and open the project folder in your terminal.

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root folder :
   ```
   MONGO_URI=your_mongodb_connection_string
   PORT=3000
   ```

4. Start the server:
   ```bash
   npm start
   ```
   Or, for auto-restart during development:
   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000` in your browser.

## API Endpoints

| Method | Endpoint      | Description         |
| ------ | ------------- | ------------------- |
| POST   | `/create`     | Create a new user   |
| GET    | `/api/users`  | Get all users       |
| PUT    | `/update/:id` | Update a user by ID |
| DELETE | `/delete/:id` | Delete a user by ID |

### Sample request body (create / update)

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "age": 25
}
```

### Status codes used

| Code | Meaning                                |
| ---- | -------------------------------------- |
| 200  | Request successful                     |
| 201  | User created                           |
| 400  | Bad request (e.g. user already exists) |
| 404  | User not found                         |
| 500  | Server error                           |

## Pages

| Route         | Page                    |
| ------------- | ----------------------- |
| `/`           | Home, create a new user |
| `/view-users` | View all users          |
| `/updateUser` | Update a user           |

## What I Learned
Building a REST API with Express and connecting it to MongoDB using Mongoose
Structuring a backend with routes, controllers and models
Using environment variables to keep secrets out of the code
Handling errors and sending the right HTTP status codes

## Author
GitHub: @shwetkamaljha