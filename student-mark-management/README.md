# Student Mark Management System

A full-stack mini project built to match the uploaded Spring Boot mini-project specifications.

## Technology stack
- Frontend: HTML5, Bootstrap 5, Vanilla JavaScript (`fetch`)
- Backend: Java 17, Spring Boot 3.3.5, Spring Web, Spring Data JPA, Bean Validation
- Database: MySQL 8
- Build: Maven

## Project architecture

`Browser (HTML/Bootstrap/JS) → REST Controller → MarkService → MarkRepository → MySQL (StudentMarks)`

Frontend files are hosted in `src/main/resources/static/`, so the UI and REST API run from the same Spring Boot server.

## Requirements
1. Java 17 or later
2. Maven 3.6+
3. Docker Desktop (recommended) OR a local MySQL 8 server

## Run using Docker (recommended)

1. Open a terminal in the project folder.
2. Start MySQL:

   ```bash
   docker compose up -d
   ```

3. Wait until the MySQL container is healthy.
4. Start the Spring Boot app:

   ```bash
   mvn spring-boot:run
   ```

5. Open **http://localhost:8080** in your browser.

The default database settings are:
- Database: `student_marks_db`
- Username: `root`
- Password: `root`
- Port: `3306`

Spring Data JPA creates/updates the `StudentMarks` table automatically (`ddl-auto=update`).

## Run with an existing MySQL installation

Create the database using `database/student_marks_db.sql` (you may skip its sample INSERT statements). Then set environment variables before running:

### Windows PowerShell

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/student_marks_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
mvn spring-boot:run
```

### macOS / Linux

```bash
export DB_URL="jdbc:mysql://localhost:3306/student_marks_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
export DB_USERNAME="root"
export DB_PASSWORD="your_mysql_password"
mvn spring-boot:run
```

## REST API endpoints

Base URL: `http://localhost:8080/api/v1/marks`

| Operation | Method | Endpoint | Purpose |
|---|---|---|---|
| Add | POST | `/api/v1/marks` | Create a mark record |
| Display all | GET | `/api/v1/marks` | List all records |
| Get by ID | GET | `/api/v1/marks/{studentId}` | Find one record |
| Update | PUT | `/api/v1/marks/{studentId}` | Update a record |
| Delete | DELETE | `/api/v1/marks/{studentId}` | Delete a record |
| Threshold report | GET | `/api/v1/marks/reports/threshold?minMarks=40` | Marks greater than or equal to threshold |
| Subject report | GET | `/api/v1/marks/reports/subject?subject=Mathematics` | Filter by subject (case-insensitive) |
| Top scorers | GET | `/api/v1/marks/reports/top?limit=5` | Highest marks first |

### Example JSON request

```json
{
  "studentName": "Ananya Rao",
  "subject": "Database Management",
  "marks": 88,
  "examDate": "2026-11-20"
}
```

## Validation and HTTP responses
- Student name and subject cannot be blank.
- Student name is limited to 100 characters; subject to 50 characters.
- Marks must be an integer from 0 to 100.
- Exam date is required.
- POST returns `201 Created`.
- GET and PUT return `200 OK`.
- DELETE returns `204 No Content`.
- Missing IDs return `404 Not Found`.
- Invalid inputs return `400 Bad Request` with a JSON message.

## Notes for lab evaluation
- Records are stored in MySQL, not in frontend/mock arrays.
- The UI supports create, read, update, delete, search, threshold, subject and top-scorer reports.
- `database/student_marks_db.sql` contains the schema and optional demonstration rows.
- Bootstrap is loaded from its CDN; internet access is needed for Bootstrap styling.
- The project uses Maven to download Spring Boot dependencies on the first build.

## Troubleshooting
- **Port 3306 already in use:** Stop the other MySQL service or change the port mapping in `docker-compose.yml` and update `DB_URL`.
- **Access denied:** Check `DB_USERNAME` and `DB_PASSWORD`.
- **Cannot connect to MySQL:** Run `docker compose ps` and wait for the database health check to pass.
- **Maven not found:** Install Maven and ensure `mvn -version` works in the terminal.
