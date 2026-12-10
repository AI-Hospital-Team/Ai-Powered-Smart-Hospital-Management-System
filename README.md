   # AI-Powered Smart Hospital Management System

<p align="center">
  **A Full-Stack Healthcare Management Platform with AI Integration**
</p>

<p align="center">
  <a href="https://ai-powered-smart-hospital-managemen.vercel.app/">
    <img src="https://img.shields.io/badge/FRONTEND-Live_Demo-087F6E?style=for-the-badge&logo=vercel&logoColor=white" alt="Frontend">
  </a>
  <a href="https://ai-smart-hospital-backend-oyuo.onrender.com">
    <img src="https://img.shields.io/badge/BACKEND-Server-6546A5?style=for-the-badge&logo=springboot&logoColor=white" alt="Backend">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Java-Backend-ED8B00?style=for-the-badge&logo=openjdk" alt="Java">
  <img src="https://img.shields.io/badge/Spring_Boot-Framework-6DB33F?style=for-the-badge&logo=springboot" alt="Spring Boot">
  <img src="https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql" alt="MySQL">
  <img src="https://img.shields.io/badge/Ollama-AI_Integration-111111?style=for-the-badge&logo=ollama" alt="Ollama">
</p>

---

## About

A full-stack hospital management application designed to organize hospital operations, manage patient information, simplify appointments, and provide AI-powered health assistance through a centralized platform.

## Three Dedicated Dashboards

### 1. Admin Panel
Designed for hospital administration and overall system management.

- Manage doctor and patient information.
- Oversee hospital-related activities.
- Monitor and manage appointment operations.
- Access centralized management features.

### 2. Doctor Panel
Designed to help doctors manage their daily hospital activities.

- View and manage appointments.
- Access patient information.
- Review patient medical records.
- Manage prescriptions and related information.

### 3. Patient Panel
Designed to give patients convenient access to their healthcare information.

- Manage personal profile information.
- Book and view appointments.
- Access available medical records.
- View prescription and billing information.

## AI Health Assistant

Integrated with **Ollama and Llama 3.2**, the AI Health Assistant provides general health-related information and symptom guidance through conversational interaction.

*It is an informational assistant, not a replacement for professional medical advice or diagnosis.*

## Application Flow

```text
                 USER LOGIN
                     |
              Role Identification
                     |
          -------------------------
          |           |           |
          v           v           v
        ADMIN       DOCTOR      PATIENT
          |           |           |
       Hospital   Appointments  Personal
      Management  & Records    Services
          |           |           |
          -------------------------
                     |
                     v
              Spring Boot APIs
                     |
              ----------------
              |              |
              v              v
            MySQL       AI Assistant
                         Ollama
                            |
                         Llama 3.2
```

## Technology & Architecture

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, HTML, CSS, JavaScript |
| Backend | Java, Spring Boot, REST APIs |
| Database | MySQL |
| AI Integration | Ollama, Llama 3.2 |
| Deployment | Vercel, Render |

## Project Structure

```text
AI-Powered-Smart-Hospital-Management-System/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   └── pom.xml
│
└── README.md
```

*Simplified project structure.*

## Team Members

**Radheshyam Subhash Wayal**  
**Prathmesh Gavram Panmand**

## Project Status

**Ongoing Development**

---

<p align="center">
  **Smarter Management. Better Healthcare.**
</p>
