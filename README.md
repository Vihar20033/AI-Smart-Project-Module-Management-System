# 🚀 AI CRUD Management System (Spring Boot + JWT + PostgreSQL)

An **AI-powered CRUD Management System** built using **Java Spring Boot** and **PostgreSQL**, featuring **JWT Authentication**, secure REST APIs, and **AI Module Generation** to automate project planning.

This application allows users to manage **Projects → Modules → Records** in a structured way with proper authorization and database integration.

---

## ✅ Features

### 🔐 Authentication & Security
- User Registration & Login
- JWT Token based Authentication
- Protected APIs using Spring Security
- Stateless session management

### 📌 Core CRUD Modules
- Project Management (Create / Read / Update / Delete)
- Module Management (Create modules under projects)
- Record Management (Store details under modules)

### 🤖 AI Integration
- AI endpoint to generate modules automatically using prompt input  
  Example: *"Generate modules for E-commerce website"*

### 🌐 Full Stack Support
- Backend: Spring Boot REST API
- Frontend: React (Vite) + Axios
- Database: PostgreSQL

---

## 🏗️ Tech Stack

### Backend
- Java
- Spring Boot
- Spring Security
- JWT
- Hibernate / JPA
- Maven

### Database
- PostgreSQL

### Frontend
- React.js (Vite)
- Axios
- HTML / CSS / JavaScript

---

## 📂 Project Structure (Backend)

```text
src/main/java/com/vihar/ai_crud
│
├── config
│   └── SecurityConfig.java
│
├── controller
│   ├── AuthController.java
│   ├── ProjectController.java
│   ├── ModuleController.java
│   ├── RecordController.java
│   └── AiController.java
│
├── entity
│   ├── User.java
│   ├── Project.java
│   ├── Module.java
│   └── Record.java
│
├── repository
│   ├── UserRepository.java
│   ├── ProjectRepository.java
│   ├── ModuleRepository.java
│   └── RecordRepository.java
│
├── security
│   ├── JwtAuthFilter.java
│   ├── JwtService.java
│   └── CustomUserDetailsService.java
│
└── AiCrudApplication.java
