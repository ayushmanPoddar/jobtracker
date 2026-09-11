JobTracker — Job Application Tracker

A full-stack web application that helps students and job seekers organize, track, and manage their job applications in one place.

Instead of maintaining applications in spreadsheets or notes, JobTracker provides a centralized dashboard where users can add applications, update their status, search and filter records, and monitor their overall application progress.

⸻

🚀 Features

🔐 Authentication & Security

* User registration and login
* JWT-based authentication
* Protected application routes
* Automatic logout when the authentication token becomes invalid
* Passwords securely handled using Spring Security

💼 Job Application Management

* Add new job applications
* View all personal applications
* Edit existing applications
* Delete applications
* Track application status:
    * Applied
    * Interview
    * Offer
    * Rejected
* Store application details such as:
    * Company
    * Role
    * Application date
    * Job description
    * Notes

📊 Dashboard

* Total applications count
* Interview count
* Offer count
* Search applications by company or role
* Filter applications by status
* Sort applications by application date

⸻

🛠️ Tech Stack

Backend

* Java
* Spring Boot
* Spring Security
* JWT
* Spring Data JPA
* Hibernate
* MySQL
* Maven

Frontend

* React.js
* JavaScript
* Tailwind CSS
* Vite
* Fetch API
* Lucide React

⸻

🏗️ Architecture

The backend follows a layered architecture:

Controller
    ↓
Service
    ↓
Repository
    ↓
Database

Backend structure

src/main/java/com/ayushman/jobtracker/
├── config/
│   └── SecurityConfig.java
│
├── controller/
│   ├── AuthController.java
│   ├── UserController.java
│   └── JobApplicationController.java
│
├── dto/
│   ├── JobApplicationRequestDTO.java
│   └── JobApplicationResponseDTO.java
│
├── entity/
│   ├── User.java
│   ├── JobApplication.java
│   └── JobStatus.java
│
├── exception/
│   ├── GlobalExceptionHandler.java
│   └── custom/
│
├── repository/
│   ├── UserRepository.java
│   └── JobApplicationRepository.java
│
├── security/
│   ├── JwtAuthenticationFilter.java
│   └── JwtService.java
│
└── service/
    ├── AuthenticationService.java
    └── JobApplicationService.java

Frontend structure

frontend/src/
├── api/
│   └── api.js
│
├── components/
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx
│   └── StatCard.jsx
│
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── AddApplication.jsx
│   └── EditApplication.jsx
│
├── App.jsx
├── main.jsx
└── index.css

⸻

🔑 Authentication Flow

JobTracker uses JWT authentication.

User
 ↓
Login
 ↓
Spring Boot Authentication
 ↓
JWT Token Generated
 ↓
Token stored in browser
 ↓
Protected API requests
 ↓
JWT Authentication Filter
 ↓
User-specific data returned

The token is sent with protected requests using:

Authorization: Bearer <JWT>

⸻

📡 API Endpoints

Authentication

Method	Endpoint	Description
POST	/auth/register	Register a new user
POST	/auth/login	Login and receive JWT

Job Applications

Method	Endpoint	Description
GET	/applications	Get user’s applications
GET	/applications/{id}	Get a specific application
POST	/applications	Create an application
PUT	/applications/{id}	Update an application
DELETE	/applications/{id}	Delete an application

⸻

⚙️ Getting Started

Prerequisites

Make sure you have installed:

* Java 17+
* Maven
* MySQL
* Node.js
* npm

⸻

1. Clone the repository

git clone https://github.com/ayushmanPoddar/jobtracker.git
cd jobtracker

⸻

2. Configure MySQL

Create a MySQL database:

CREATE DATABASE jobtracker;

The backend expects:

Database: jobtracker
Username: root

The database password is read from an environment variable rather than being stored directly in the project.

Set:

export MYSQL_PASSWORD=your_mysql_password

On Windows PowerShell:

$env:MYSQL_PASSWORD="your_mysql_password"

⸻

3. Start the backend

From the project root:

./mvnw spring-boot:run

The backend runs on:

http://localhost:8080

⸻

4. Start the frontend

Open another terminal:

cd frontend

Install dependencies:

npm install

Start the development server:

npm run dev

The frontend will normally be available at:

http://localhost:5173

⸻

🔄 Application Flow

Register
   ↓
Automatic Login
   ↓
Dashboard
   ↓
Add Job Application
   ↓
Track Status
   ↓
Edit / Delete
   ↓
Search / Filter / Sort
   ↓
Monitor Application Progress

⸻

🧪 Example Application

A user can create an application such as:

Company: Google
Role: Software Engineer Intern
Status: INTERVIEW
Applied Date: 2026-09-01
Notes: Technical interview scheduled

The application then appears on the dashboard and contributes to the relevant statistics.

⸻

🔒 Security

Sensitive credentials are not stored directly in the repository.

For example, the MySQL password is loaded through:

spring.datasource.password=${MYSQL_PASSWORD}

Environment files and local development files are excluded through .gitignore.

⸻

📚 What I Learned

This project was built to strengthen practical full-stack development skills, including:

* Designing REST APIs with Spring Boot
* Layered backend architecture
* Spring Security
* JWT authentication
* Authentication and authorization
* DTO-based API design
* Spring Data JPA
* Hibernate
* Entity relationships
* MySQL database integration
* React component development
* React state management
* API integration using Fetch
* Protected frontend routes
* CRUD operations
* Search, filtering and sorting
* Git and GitHub workflow

⸻

🔮 Future Improvements

Possible future improvements include:

* Application analytics and charts
* Pagination
* Email reminders
* Interview scheduling
* Job description attachments
* Deployment with a cloud database
* Production environment configuration

⸻

👨‍💻 Author

Ayushman Poddar

Electronics & Communication Engineering student interested in software development and full-stack engineering.

⸻

📄 License

This project is intended for educational and portfolio purposes.
