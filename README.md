# 🚀 Live Demo

**Student Mark Management System:**  
🌐 [Click here to access the live application](http://student-mark-management-system-production-ef3b1f25.up.railway.app/)

---
# 🎓 Student Mark Management System

A full-stack web application developed using **Java Spring Boot, MySQL, HTML, CSS, Bootstrap and JavaScript** to manage student examination records efficiently.

The Student Mark Management System provides an easy-to-use interface for adding, viewing, updating, deleting and analysing student marks. It helps manage academic records, calculate performance statistics and generate useful reports.

---
Display them in this section:

### Dashboard
![Student Mark Management Dashboard](screenshots/dashboard.png)
<img width="1897" height="920" alt="Screenshot 2026-12-03 141606" src="https://github.com/user-attachments/assets/39bbfe64-12cb-48c7-a7d9-c89d9f1a2659" />


### Add Student Marks
![Add Student Marks](screenshots/add-student.png)
<img width="1897" height="1015" alt="Screenshot 2026-12-03 141420" src="https://github.com/user-attachments/assets/352d8d22-8e57-40c4-b3c2-201f966e09a1" />



### Student Records
![Student Records Report](screenshots/student-records.png)
<img width="1776" height="772" alt="Screenshot 2026-12-03 141403" src="https://github.com/user-attachments/assets/c2efcaca-9e3a-4f02-9409-e84eed537da6" />



### Edit Student Marks
![Edit Student Marks](screenshots/edit-student.png)
<img width="1917" height="985" alt="Screenshot 2026-12-03 141443" src="https://github.com/user-attachments/assets/57b60fa8-b407-4b9e-9e30-6582fb9ff090" />


### Academic Reports
![Academic Reports](screenshots/reports.png)
<img width="1901" height="1011" alt="Screenshot 2026-12-03 141353" src="https://github.com/user-attachments/assets/47bbb628-402a-450a-ae6d-fc80abb73bb5" />


## 📌 Table of Contents

1. Project Overview
2. Objectives
3. Features
4. Technology Stack
5. System Architecture
6. Project Modules
7. Database Design
8. REST API Documentation
9. Validation and Error Handling
10. Project Folder Structure
11. Installation and Setup
12. Running the Application
13. Deployment
14. Screenshots
15. Future Enhancements
16. Author

---

## 1. Project Overview

The Student Mark Management System is a web-based academic record management application designed to simplify the process of maintaining student examination details.

The application allows users to maintain student information, record subject-wise marks, update existing records, delete unwanted records and generate performance-based reports.

The backend is developed using Spring Boot and Spring Data JPA, while MySQL is used to store student records permanently.

The frontend provides an interactive dashboard with a clean and responsive design.

## 2. Objectives

- To simplify student examination record management.
- To reduce manual work in maintaining academic records.
- To provide centralized storage of student marks.
- To perform CRUD operations efficiently.
- To generate subject-wise and performance-based reports.
- To calculate average and highest marks.
- To improve accuracy through input validation.
- To provide a user-friendly academic management interface.

## 3. Features

### Student Record Management
- Add new student examination records.
- View all registered student records.
- Edit existing student details and marks.
- Delete student records using their unique ID.
- Automatically generate a unique Student ID.

### Academic Performance Analysis
- Calculate the total number of records.
- Calculate average marks.
- Identify the highest marks.
- Display pass and needs-improvement results.
- Use 40 marks as the pass threshold.

### Quick Reports
- Filter records using minimum marks.
- Generate subject-wise reports.
- Display top scorers.
- View all registered records.

### Search Functionality
- Search student records by student name.
- Search records by subject.
- Display matching results dynamically.

### Input Validation
- Student name cannot be empty.
- Subject cannot be empty.
- Marks must be between 0 and 100.
- Marks must be entered as a whole number.
- Exam date is mandatory.
- Student names and subjects have maximum length restrictions.

### User Interface
- Responsive dashboard.
- Bootstrap-based layout.
- Interactive forms and buttons.
- Student marks report table.
- Success and error notifications.
- Separate Add/Edit interfaces in the demonstrated interface.

---

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| Java 17 | Core programming language |
| Spring Boot 3.3.5 | Backend application development |
| Spring Web | REST API development |
| Spring Data JPA | Database operations |
| Hibernate | ORM and database mapping |
| MySQL 8 | Relational database |
| HTML5 | Webpage structure |
| CSS3 | Styling and layout |
| Bootstrap 5.3.3 | Responsive user interface |
| JavaScript | Frontend functionality and API communication |
| Maven | Dependency management and build automation |
| Docker | MySQL containerization |
| Git and GitHub | Version control and project hosting |

---

## 5. System Architecture

The application follows a layered architecture.

**Application Flow:**

Browser → HTML/CSS/JavaScript → REST Controller → Service Layer → Repository Layer → MySQL Database

### Backend Architecture

**1. Controller Layer**

- Handles incoming HTTP requests.
- Provides REST API endpoints.
- Receives student details from the frontend.
- Sends appropriate responses.

**2. Service Layer**

- Contains application business logic.
- Handles adding and updating records.
- Retrieves student information.
- Performs filtering and report operations.

**3. Repository Layer**

- Extends Spring Data JPA.
- Communicates with the MySQL database.
- Performs database CRUD operations.
- Provides custom query methods.

**4. Entity Layer**

- Defines the StudentMark entity.
- Maps Java fields to database columns.
- Applies validation constraints.

**5. Exception Handling Layer**

- Handles invalid requests.
- Handles missing student records.
- Provides structured error responses.

---

## 6. Project Modules

### Module 1: Dashboard

The dashboard provides an overview of student academic records.

It displays:
- Total Records
- Average Marks
- Highest Marks
- Student Marks Report

### Module 2: Add Student Marks

Allows users to enter:
- Student Name
- Subject
- Marks
- Examination Date

After successful validation, the record is saved in the MySQL database.

### Module 3: View Student Records

Displays registered student examination records in a structured table.

The table contains:
- Student ID
- Student Name
- Subject
- Marks
- Exam Date
- Result
- Actions

### Module 4: Update Student Marks

Allows users to select an existing record and modify student details, subject, marks and examination date.

### Module 5: Delete Student Records

Allows users to delete a selected record using its unique Student ID after confirmation.

### Module 6: Quick Reports

Provides three major report operations:

- **Minimum Marks Report:** Displays records with marks greater than or equal to the specified value.
- **Subject-wise Report:** Displays records belonging to a selected subject.
- **Top Scorers Report:** Displays students with the highest marks in descending order.

### Module 7: Search

Allows users to search the displayed records using student names or subject names.

---

## 7. Database Design

**Database Name:** `student_marks_db`

**Table Name:** `StudentMarks`

| Column | Data Type | Description |
|---|---|---|
| StudentID | INT | Primary Key, Auto Increment |
| StudentName | VARCHAR(100) | Student Name |
| Subject | VARCHAR(50) | Subject Name |
| Marks | INT | Examination Marks (0–100) |
| ExamDate | DATE | Examination Date |

### Database Constraints

- StudentID is the primary key.
- StudentID is automatically generated.
- StudentName cannot be NULL.
- Subject cannot be NULL.
- Marks cannot be NULL.
- Marks must be between 0 and 100.
- ExamDate cannot be NULL.

### Database Connection

The application connects to MySQL using Spring Data JPA and Hibernate.

Hibernate automatically creates or updates the database table using:

`spring.jpa.hibernate.ddl-auto=update`

The SQL database initialization script is available at:

`database/student_marks_db.sql`

---

## 8. REST API Documentation

**Base URL:**

`/api/v1/marks`

| Operation | HTTP Method | Endpoint |
|---|---|---|
| Get All Records | GET | `/api/v1/marks` |
| Get Record by ID | GET | `/api/v1/marks/{studentId}` |
| Add Student Record | POST | `/api/v1/marks` |
| Update Student Record | PUT | `/api/v1/marks/{studentId}` |
| Delete Student Record | DELETE | `/api/v1/marks/{studentId}` |
| Minimum Marks Report | GET | `/api/v1/marks/reports/threshold?minMarks=40` |
| Subject-wise Report | GET | `/api/v1/marks/reports/subject?subject=Computer%20Networks` |
| Top Scorers | GET | `/api/v1/marks/reports/top?limit=5` |

### Sample JSON Request

```json
{
  "studentName": "Sthuthi",
  "subject": "Artificial Intelligence",
  "marks": 78,
  "examDate": "2026-10-28"
}
```

### HTTP Response Codes

| Status Code | Description |
|---|---|
| 200 | Successful request |
| 201 | Student record created |
| 204 | Student record deleted |
| 400 | Invalid input |
| 404 | Student record not found |
| 500 | Internal server error |

---

## 9. Validation and Error Handling

The application uses Jakarta Bean Validation and custom exception handling.

Validation includes:

- `@NotBlank` – Ensures student name and subject are provided.
- `@NotNull` – Ensures marks and examination date are provided.
- `@Size` – Restricts maximum field length.
- `@Min(0)` – Prevents negative marks.
- `@Max(100)` – Restricts marks to 100.

The GlobalExceptionHandler handles validation failures, missing records and unexpected server errors.

---

## 10. Project Folder Structure

```text
student-mark-management/
│
├── database/
│   └── student_marks_db.sql
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/studentmarks/
│       │       ├── StudentMarkManagementApplication.java
│       │       │
│       │       ├── controller/
│       │       │   └── MarkController.java
│       │       │
│       │       ├── entity/
│       │       │   └── StudentMark.java
│       │       │
│       │       ├── repository/
│       │       │   └── MarkRepository.java
│       │       │
│       │       ├── service/
│       │       │   └── MarkService.java
│       │       │
│       │       └── exception/
│       │           ├── GlobalExceptionHandler.java
│       │           └── ResourceNotFoundException.java
│       │
│       └── resources/
│           ├── application.properties
│           └── static/
│               ├── index.html
│               ├── css/
│               │   └── style.css
│               └── js/
│                   └── app.js
│
├── docker-compose.yml
├── pom.xml
├── .gitignore
└── README.md
```

---

## 11. Installation and Setup

### Prerequisites

Install the following software:

1. Java JDK 17 or later.
2. Apache Maven 3.6 or later.
3. MySQL 8 or Docker Desktop.
4. Visual Studio Code, IntelliJ IDEA or Spring Tool Suite.
5. Git.

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

### Step 2: Open the Project

```bash
cd student-mark-management
```

### Step 3: Start MySQL Using Docker

```bash
docker compose up -d
```

The Docker Compose configuration starts a MySQL 8.4 database container.

Default local development configuration:

- Database: student_marks_db
- Username: root
- Password: root
- Port: 3306

**Note:** These are development defaults. Change the credentials before production deployment.

### Step 4: Build the Application

```bash
mvn clean install
```

### Step 5: Run the Application

```bash
mvn spring-boot:run
```

### Step 6: Open the Application

Open the following URL in your browser:

```text
http://localhost:8080
```

The Student Mark Management dashboard will be displayed.

---

## 12. Running the Application

Once the Spring Boot application starts successfully:

1. Open the dashboard.
2. Select Add Mark.
3. Enter student details.
4. Select the subject.
5. Enter marks between 0 and 100.
6. Select the examination date.
7. Click Save Record.
8. View the saved information in the student records report.
9. Use Edit or Delete to manage existing records.
10. Use Quick Reports to analyse academic performance.

---

## 13. Deployment

The application can be deployed online using **Railway**, with the Spring Boot application and MySQL database running as separate services.

### Deployment Using Railway

**Step 1: Prepare GitHub Repository**

- Upload the complete Spring Boot project to GitHub.
- Ensure that `pom.xml`, `src`, and the other project files are included.
- Do not upload database passwords or private credentials.

**Step 2: Create a Railway Account**

Visit:

https://railway.com/

Sign in and create a new project.

**Step 3: Deploy MySQL Database**

- Add a MySQL database service.
- Wait for the database deployment to finish.
- Note the database connection variables.

**Step 4: Deploy Spring Boot Application**

- Select Deploy from GitHub Repository.
- Connect your GitHub account.
- Select your Student Mark Management repository.
- If the project is inside a subfolder, configure the root directory as `student-mark-management`.
- Allow Railway to build the application using Maven.

**Step 5: Configure Environment Variables**

Configure the following variables in the Spring Boot service:

| Variable | Value |
|---|---|
| PORT | 8080 |
| DB_URL | Railway MySQL JDBC connection URL |
| DB_USERNAME | Railway MySQL username |
| DB_PASSWORD | Railway MySQL password |

Example JDBC URL:

```text
jdbc:mysql://MYSQL_HOST:MYSQL_PORT/MYSQL_DATABASE?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
```

Replace the placeholders with the actual private connection details supplied by your MySQL service.

**Step 6: Deploy the Application**

- Save the environment variables.
- Trigger deployment.
- Check the application build and runtime logs.
- Wait until the application starts successfully.

**Step 7: Generate Public URL**

- Open the Spring Boot service settings.
- Navigate to Networking.
- Generate a public domain.
- Open the generated URL in your browser.

Your Student Mark Management System will then be accessible through the deployed public URL.

**Important Deployment Notes:**

- Use private database connection details, not localhost.
- Never publish database passwords in GitHub.
- Use a strong production database password.
- Keep database storage persistent.
- The application already supports the Railway-provided `PORT` variable.
- Configure the database using `DB_URL`, `DB_USERNAME` and `DB_PASSWORD`, which are supported by `application.properties`.

Deployment is complete only after the application and database have both been successfully deployed and tested.

---

## 14. Screenshots

Add your application screenshots to a folder named `screenshots` in the GitHub repository.

Suggested screenshot organization:

```text
screenshots/
├── dashboard.png
├── add-student.png
├── student-records.png
├── edit-student.png
└── reports.png
```



---

## 15. Future Enhancements

The following features can be implemented in future versions:

- Student login and administrator authentication.
- Role-based access control.
- Student profile management.
- Export reports to PDF and Excel.
- Graphical performance analysis using charts.
- Attendance management.
- Semester-wise examination records.
- Email notifications.
- Advanced filtering and pagination.
- Automated database backup.

---

## 16. Author

**Project Name:** Student Mark Management System

**Developed By:** Sthuthi

**Department:** Computer Science and Engineering (CSE)

**Project Type:** Full Stack Web Application

**Backend:** Java Spring Boot

**Database:** MySQL

**Frontend:** HTML, CSS, Bootstrap and JavaScript

---

## Conclusion

The Student Mark Management System provides an efficient and user-friendly solution for managing student academic records.

By integrating Spring Boot, REST APIs, Spring Data JPA and MySQL, the application supports reliable data storage and efficient record management. Its reporting and performance analysis features help simplify the process of monitoring student academic performance.

The project demonstrates practical implementation of full-stack web development, backend programming, database connectivity, RESTful services and frontend integration.
