# Student Management System

A full-stack CRUD web application built with **Java Spring Boot** (backend) and **ReactJS** (frontend).

## Features
- Add, edit, delete, and view students
- Search students by name
- In-memory H2 database (no setup needed)
- REST API with full CRUD operations
- Clean responsive UI

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Backend | Java 17, Spring Boot 3, Spring Data JPA |
| Frontend | ReactJS 18, Axios |
| Database | H2 (in-memory) |
| Tools | Maven, Git |

## How to Run

### Backend
```bash
cd backend
./mvnw spring-boot:run
```
Runs on: http://localhost:8080

### Frontend
```bash
cd frontend
npm install
npm start
```
Runs on: http://localhost:3000

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/students | Get all students |
| GET | /api/students/{id} | Get student by ID |
| POST | /api/students | Create student |
| PUT | /api/students/{id} | Update student |
| DELETE | /api/students/{id} | Delete student |
| GET | /api/students/search?name= | Search by name |
