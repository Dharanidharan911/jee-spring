# JEE Main Backend: Comprehensive Test Guide

This guide provides the exact steps and payloads to verify the backend system before moving to the frontend.

## 1. Startup
Ensure Oracle and MongoDB are running, then start the Spring Boot app:
```powershell
./mvnw.cmd spring-boot:run
```
**Endpoint Base**: `http://localhost:9090`

---

## 2. Authentication Flow (Public)

### Step 1: Register a New Student
**POST** `/api/auth/register`
```json
{
  "fullName": "Test Student",
  "email": "student@test.com",
  "password": "Password@123",
  "aadharNumber": "123456789012",
  "phone": "9876543210"
}
```

### Step 2: Login
**POST** `/api/auth/login`
```json
{
  "email": "student@test.com",
  "password": "Password@123"
}
```
> [!IMPORTANT]
> Copy the `token` from the response. In Postman, go to **Auth** tab -> **Type: Bearer Token** -> Paste the token.

---

## 3. Student Operations (Requires ROLE_STUDENT)

### Get Profile
**GET** `/api/students/profile`

### List Available Exams
**GET** `/api/exams`

---

## 4. Admin Operations (Requires ROLE_ADMIN)

### Step 1: Admin Login
The default admin is configured in `application.properties` (usually `admin@nta.ac.in`). You can register this email via Step 1 if it doesn't exist, then login to get an Admin Token.

### Step 2: Evaluate a Candidate
**POST** `/api/admin/evaluate/{regId}`
*Calculates marks from MongoDB CBT responses and saves to Oracle Results.*

### Step 3: Generate Session Percentiles
**POST** `/api/admin/generate-percentiles/{sessionId}`
*Computes NTA Score for all students in a specific session.*

### Step 4: Generate Final Merit List
**POST** `/api/admin/generate-merit-list/{examId}`
*Generates CRL (Common Rank List) across all sessions for an exam.*

---

## 5. Database Verification

### Oracle (Relational)
Connect to verify that tables are auto-generated and data is flowing:
```sql
SELECT * FROM STUDENT;
SELECT * FROM REGISTRATION;
SELECT * FROM RESULT ORDER BY TOTAL_MARKS DESC;
```

### MongoDB (NoSQL)
Verify CBT session data and question bank:
```javascript
use jee_main_db
db.questions.find().pretty()
db.cbt_sessions.find()
```

---

## 6. Troubleshooting
- **403 Forbidden**: Ensure you are using `http://localhost:9090/api/auth/login` and that the body is correct JSON.
- **Connection Refused**: Check if `server.port` in `application.properties` is still `9090`.
- **Expired Token**: Logout and Login again to get a fresh JWT.
