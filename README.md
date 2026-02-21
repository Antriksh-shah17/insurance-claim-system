# 🏦 Smart Insurance Claim Processing System

Welcome to the Smart Insurance Claim Processing System.

This backend application is built using Node.js, Express.js, PostgreSQL, JWT Authentication, and Docker.  
The application runs using Docker Compose.

---

## 🚀 Setup Instructions

### 1. Clone the Repository

git clone https://github.com/YOUR_USERNAME/insurance-claim-system.git  
cd insurance-claim-system

---

### 2. Create Environment File

Create a `.env` file in the root directory:

PORT=5000  
DB_HOST=db  
DB_USER=postgres  
DB_PASSWORD=password  
DB_NAME=insurance  
DB_PORT=5432  
JWT_SECRET=your_secret_key  

---

### 3. Run the Application

docker compose up --build  

If you encounter database-related issues:

- Ensure Docker Desktop is running
- Ensure port 5432 is not already in use
- Ensure database name is `insurance`

---

## 🌐 Base URL

http://localhost:5000/api

---

# 🔐 Authentication APIs

## Register User

Method: POST  
URL: {baseurl}/auth/register  

Request Body:

{
  "name": "Antriksh",
  "email": "antriksh@gmail.com",
  "password": "123456"
}

---

## Login User

Method: POST  
URL: {baseurl}/auth/login  

Request Body:

{
  "email": "antriksh@gmail.com",
  "password": "123456"
}

Response:

{
  "token": "JWT_TOKEN"
}

Save this token to access protected routes.

---

# 📄 Policy APIs (Protected)

Add Header:

Authorization: Bearer <JWT_TOKEN>

---

## Create Policy

Method: POST  
URL: {baseurl}/policies  

Request Body:

{
  "policy_number": "POL123",
  "coverage_amount": 500000,
  "policy_type": "Health"
}

---

## Get User Policies

Method: GET  
URL: {baseurl}/policies  

---

# 💰 Claim APIs (Protected)

## Submit Claim

Method: POST  
URL: {baseurl}/claims  

Request Body:

{
  "policy_id": 1,
  "claim_amount": 20000,
  "reason": "Hospitalization"
}

---

## Get All Claims

Method: GET  
URL: {baseurl}/claims  

---

# 🗄 Database Tables

Users  
- id (Primary Key)  
- name  
- email (Unique)  
- password (Hashed)  
- role (Default: user)  

Policies  
- id (Primary Key)  
- user_id (Foreign Key)  
- policy_number  
- coverage_amount  
- policy_type  

Claims  
- id (Primary Key)  
- policy_id (Foreign Key)  
- claim_amount  
- reason  
- status (Default: Submitted)  

---

# 🐳 Docker Services

- db → PostgreSQL database  
- app → Node.js backend server  

---

# 🛠 Tech Stack

- Node.js  
- Express.js  
- PostgreSQL  
- JWT Authentication  
- Docker  
- Docker Compose  

---

# ⚡ Useful Commands

docker ps  
docker compose logs  
docker compose down  

---

If you encounter any issues, ensure Docker is running and environment variables are configured correctly.
