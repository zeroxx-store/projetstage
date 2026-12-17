# AGENTS.md - Gestion de Formation (Tan-Tan)

## Project Structure & Architecture
- **Monorepo / Multi-Package**:
  - `backend/`: Java 17, Spring Boot 3.2.0, Spring Data MongoDB, Maven (`pom.xml`).
  - `frontend/`: React 18, React Router v6, Bootstrap 5, Chart.js (`package.json`, proxy configured to `http://localhost:8080`).
- **Database**: MongoDB (default port `27017`, local data dir `C:\data\db`).

## Developer Commands & Startup
- **Quick Start (Windows)**:
  ```cmd
  start.bat
  ```
  Launches MongoDB, Spring Boot backend (`:8080`), and React frontend (`:3000`).
- **Backend (`backend/`)**:
  - Run app: `mvn spring-boot:run`
  - Test: `mvn test`
- **Frontend (`frontend/`)**:
  - Install: `npm install`
  - Dev server: `npm start`
  - Test: `npm test`

## Business Constraints & Domain Rules
- **Établissement**: Deletion is blocked if any `Enseignant` is attached.
- **Enseignant**: Deletion is blocked if registered in any future `Formation`.
- **Formation**: Deletion is blocked if the formation date is in the past.
