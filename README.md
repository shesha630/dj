# DJ Booking Platform - Full Stack + QE Capstone

A complete end-to-end web capstone for a DJ booking marketplace (BookMyDJ style), including frontend, backend, MySQL schema, STLC deliverables, and Playwright automation framework.

## Tech Stack
- Frontend: React + Vite (JavaScript)
- Backend: Node.js + Express.js (MVC style)
- Database: MySQL
- Automation: Playwright (JavaScript, POM)

## Project Structure
```text
DJ/
+-- frontend/                     # React Vite app
¦   +-- src/
¦   ¦   +-- api/
¦   ¦   +-- components/
¦   ¦   +-- context/
¦   ¦   +-- pages/
¦   ¦   +-- styles/
¦   +-- ...
+-- backend/                      # Express API + MVC
¦   +-- src/
¦   ¦   +-- config/
¦   ¦   +-- controllers/
¦   ¦   +-- middleware/
¦   ¦   +-- routes/
¦   ¦   +-- services/
¦   +-- .env
+-- database/
¦   +-- schema.sql                # Tables + FK + constraints + sample data
¦   +-- queries.sql               # CRUD + joins + UI-vs-DB checks
+-- qe/
¦   +-- 01_Test_Strategy.md
¦   +-- 02_Test_Plan.md
¦   +-- 03_Test_Scenarios.md
¦   +-- 04_Test_Cases.md          # 120 test cases (15/module)
¦   +-- 05_Test_Data_Sheet.md
¦   +-- 06_Test_Execution_Report.md
¦   +-- 07_Defect_Report.md
¦   +-- 08_Defect_Lifecycle_Tracker.md
¦   +-- 09_Test_Summary_Report.md
+-- automation/
    +-- playwright.config.js
    +-- tests/
        +-- specs/
        +-- pages/
        +-- utils/
        +-- fixtures/
        +-- config/
        +-- reports/
```

## Implemented Modules
1. User Authentication (register/login/logout/OTP/forgot password)
2. DJ Discovery and Search (location/genre/price/rating filters)
3. DJ Profile Management (profile details and metadata)
4. Booking System (date/time/event type/conflict validation)
5. Payment Simulation (advance/full/failure path)
6. Booking Management (status lifecycle)
7. Reviews & Ratings (post-completion only + duplicate block)
8. Admin Panel (dashboard and booking status control)

## Setup Instructions

### 0) One-Command Bootstrap (PowerShell)
From project root:
```powershell
.\bootstrap.ps1
```

Useful options:
```powershell
# Skip DB check/import
.\bootstrap.ps1 -SkipDbCheck

# Start automation as well
.\bootstrap.ps1 -StartAutomation

# Custom DB credentials
.\bootstrap.ps1 -DbUser root -DbPassword your_password -DbHost localhost -DbPort 3306 -DbName dj_booking
```

### 1) Database Setup
1. Create MySQL database and tables:
   - Run `database/schema.sql`
2. Validate using SQL checks:
   - Run `database/queries.sql`

### 2) Backend Setup
```bash
cd backend
npm install
npm run dev
```
Backend default URL: `http://localhost:5000`

### 3) Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend default URL: `http://localhost:5173`

### 4) Automation Setup
```bash
cd automation
npm install
npx playwright install chromium
npm test
```
Open Playwright HTML report:
```bash
npm run test:report
```

## API Endpoints (Core)
- `POST /api/auth/register`
- `POST /api/auth/verify-otp`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`
- `GET /api/djs`
- `GET /api/djs/:id`
- `POST /api/bookings`
- `GET /api/bookings/my`
- `POST /api/payments`
- `POST /api/reviews`
- `GET /api/admin/dashboard`
- `PATCH /api/admin/bookings/:bookingId/status`

## Playwright Framework Architecture
```text
automation/
 +-- tests/specs/         # Module-wise specs
 +-- tests/pages/         # POM classes
 +-- tests/utils/         # Wait/screenshot helpers
 +-- tests/fixtures/      # JSON test data
 +-- tests/config/        # Environment config
 +-- tests/reports/       # HTML + screenshots
```

## Constraints Followed
- Web app only
- Chrome/Chromium only
- No performance testing
- No security testing
- UI-focused validation with DB checks

## Notes
- This is capstone-ready starter implementation with QE assets.
- You can extend specs to full 120 automation mapping by linking each test case ID to a spec.
