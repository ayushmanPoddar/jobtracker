# ApplyWise

## **AI Job Tracker**

A full-stack web application that helps students and job seekers organize, track, and manage their job applications in one place.

Instead of maintaining applications in spreadsheets or notes, ApplyWise provides a centralized dashboard where users can add applications, update their status, search and filter records, and monitor their overall application progress.

---

## 🚀 Features

### 🔐 Authentication & Security

* User registration and login
* JWT-based authentication
* Protected application routes
* Automatic logout when the authentication token becomes invalid
* Passwords securely handled using Spring Security

### 💼 Job Application Management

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

### 🤖 AI-Powered Job Description Analyzer

* Integrated Google Gemini API for AI-powered job description analysis
* Generate summaries of job descriptions
* Identify required skills and important keywords
* Assess job description difficulty
* Get relevant interview preparation topics
* Generate potential interview questions based on job descriptions

### 📊 Dashboard

* Total applications count
* Interview count
* Offer count
* Search applications by company or role
* Filter applications by status
* Sort applications by application date

---

## 🛠️ Tech Stack

### Backend

* Java
* Spring Boot
* Spring Security
* JWT
* Spring Data JPA
* Hibernate
* MySQL
* Maven
* Google Gemini API

### Frontend

* React.js
* JavaScript
* Tailwind CSS
* Vite
* Fetch API
* Lucide React

---

## 🏗️ Architecture

The backend follows a layered architecture:

**Controller → Service → Repository → Database**

- **Backend:** Spring Boot REST API with JWT-secured endpoints, DTO-based request/response layer, and Spring Data JPA repositories backed by MySQL
- **Frontend:** React + Vite SPA consuming the API via Fetch, with protected routes and a Tailwind-based dashboard
- **AI Integration:** Google Gemini API integrated through the Spring Boot backend to analyze job descriptions and generate useful career-related insights

---

## 🔑 Authentication Flow

ApplyWise uses JWT authentication.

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

`Authorization: Bearer <JWT>`

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login and receive JWT |

### Job Applications

| Method | Endpoint | Description |
|---|---|---|
| GET | `/applications` | Get user's applications |
| GET | `/applications/{id}` | Get a specific application |
| POST | `/applications` | Create an application |
| PUT | `/applications/{id}` | Update an application |
| DELETE | `/applications/{id}` | Delete an application |
| POST | `/applications/{id}/analyze` | Analyze a job description using AI |

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have installed:

* Java 17+
* Maven
* MySQL
* Node.js
* npm

---

### 1. Clone the repository

```bash
git clone https://github.com/ayushmanPoddar/jobtracker.git
cd jobtracker
```

### 2. Configure MySQL

Create a MySQL database:

```sql
CREATE DATABASE jobtracker;
```

The backend expects:

Database: `jobtracker`  
Username: `root`

The database password is read from an environment variable rather than being stored directly in the project.

Set:

```bash
export MYSQL_PASSWORD=your_mysql_password
```

On Windows PowerShell:

```powershell
$env:MYSQL_PASSWORD="your_mysql_password"
```

### 3. Configure Google Gemini API

ApplyWise uses the Google Gemini API for AI-powered job description analysis.

* Obtain an API key from Google AI Studio.
* Set the API key as an environment variable.

On macOS/Linux:

```bash
export GEMINI_API_KEY=your_gemini_api_key
```

On Windows PowerShell:

```powershell
$env:GEMINI_API_KEY="your_gemini_api_key"
```

Make sure the backend configuration references the environment variable:

```properties
gemini.api-key=${GEMINI_API_KEY}
```

### 4. Start the backend

From the project root:

```bash
./mvnw spring-boot:run
```

The backend runs on:

`http://localhost:8080`

### 5. Start the frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will normally be available at:

`http://localhost:5173`

---

## 🔄 Application Flow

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
Analyze Job Description with AI  
   ↓  
Monitor Application Progress

---

## 🧪 Example Application

A user can create an application such as:

Company: Google  
Role: Software Engineer Intern  
Status: INTERVIEW  
Applied Date: 2026-09-01  
Notes: Technical interview scheduled

The application then appears on the dashboard and contributes to the relevant statistics.

Users can also analyze the job description using AI to identify required skills, keywords, and interview preparation topics.

---

## 🔒 Security

Sensitive credentials are not stored directly in the repository.

For example, the MySQL password is loaded through:

```properties
spring.datasource.password=${MYSQL_PASSWORD}
```

The Gemini API key is also loaded through an environment variable:

```properties
gemini.api-key=${GEMINI_API_KEY}
```

Environment files and local development files are excluded through `.gitignore`.

---

## 📚 What I Learned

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
* Integrating Google Gemini API
* Building AI-powered application features
* Git and GitHub workflow

---

## 🔮 Future Improvements

Possible future improvements include:

* Application analytics and charts
* Pagination
* Email reminders
* Interview scheduling
* Job description attachments
* Deployment with a cloud database
* Production environment configuration

---

## 👨‍💻 Author

**Ayushman Poddar**

 Engineering student interested in software development and full-stack engineering.

---

## 📄 License

This project is intended for educational and portfolio purposes.
