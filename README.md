# Student Management System API

[cite_start]A RESTful API built with Node.js, Express, and MongoDB following Clean Architecture principles. [cite: 4]

## Features
- [cite_start]CRUD operations for Students (Create, Read, Update, Delete) [cite: 12]
- [cite_start]Clean Architecture (Controllers, Services, Models, Routes, Middleware) [cite: 20]
- [cite_start]Global Error Handling [cite: 55, 62]
- [cite_start]Input Sanitization & CORS [cite: 52, 53]

## Technologies Used
- [cite_start]Node.js & Express.js [cite: 16, 17]
- [cite_start]MongoDB & Mongoose [cite: 18, 19]
- dotenv, cors, express-mongo-sanitize

## [cite_start]Setup Instructions [cite: 74]
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. [cite_start]Create a `.env` file and add your `MONGO_URI` and `PORT`. [cite: 60, 75]
4. Run `npm run dev` to start the server with nodemon.

## [cite_start]API Endpoints [cite: 76]
- [cite_start]**POST /api/students**: Create a new student [cite: 41]
- [cite_start]**GET /api/students**: Get all students [cite: 43]
- [cite_start]**GET /api/students/:id**: Get a student by ID [cite: 45]
- [cite_start]**PUT /api/students/:id**: Update student details [cite: 47]
- [cite_start]**DELETE /api/students/:id**: Delete a student [cite: 49]