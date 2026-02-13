## Lab 4 – Users Database (Mongoose Validation)

This project is a simple REST API built with `express` and `mongoose` for COMP 3133 Lab 04.

### Setup

- **Install dependencies**

```bash
npm install
```

### Run the server

```bash
npm run dev
# or
npm start
```

The API will run on `http://localhost:3001`.

### Endpoints

- **GET `/`** – health check, returns a simple JSON message.
- **POST `/users`** – insert one user (JSON object) or many users (JSON array).
- **GET `/users`** – list all users (for quick verification).

You can use `UserData.json` with Postman to test inserting the sample users by sending its contents as the body of a `POST http://localhost:3001/users` request with `Content-Type: application/json`.

