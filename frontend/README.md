# AI-Powered Smart Hospital Management System

<p align="center">
  <img src="https://img.shields.io/badge/Project-Ongoing-orange?style=for-the-badge" alt="Project Status">
  <img src="https://img.shields.io/badge/Java-Spring_Boot-blue?style=for-the-badge&logo=springboot" alt="Spring Boot">
  <img src="https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/Database-MySQL-4479A1?style=for-the-badge&logo=mysql" alt="MySQL">
</p>

## Live Demo

- **Frontend:** https://ai-powered-smart-hospital-managemen.vercel.app/
- **Backend Server:** https://ai-smart-hospital-backend-oyuo.onrender.com

## About

The AI-Powered Smart Hospital Management System is a web application designed to manage common hospital activities.

It provides separate access for Admin, Doctor, and Patient roles.

The system also includes an AI Health Assistant powered by Ollama and Llama 3.2.

**Project Status: Ongoing**

## Key Features

- Role-based access.
- Patient management.
- Doctor management.
- Appointment scheduling.
- Medical records management.
- Prescription management.
- Billing management.
- Patient profiles.
- AI Health Assistant.

## User Roles

### 1. Admin

- Manage doctors and patients.
- Manage hospital information.
- Handle administrative activities.

### 2. Doctor

- View appointments.
- Access patient information.
- Manage medical records.
- Manage prescriptions.

### 3. Patient

- Manage profile information.
- Book appointments.
- View appointments.
- Access available medical information.

## AI Health Assistant

The system includes an AI Health Assistant using:

- Ollama
- Llama 3.2

It provides general health-related information.

**Note:** It is not a replacement for professional medical advice, diagnosis, or treatment.

## Technology Stack

### Frontend

- React.js
- Vite
- HTML
- CSS
- JavaScript

### Backend

- Java
- Spring Boot
- REST APIs

### Database

- MySQL

### AI Integration

- Ollama
- Llama 3.2

### Development Tools

- Git
- GitHub
- VS Code

## System Architecture

```text
          Admin / Doctor / Patient
                    |
              React Frontend
                    |
                REST APIs
                    |
           Spring Boot Backend
                    |
                  MySQL
                    |
           AI Health Assistant
             Ollama / Llama 3.2
```

## Project Structure

```text
AI-Powered-Smart-Hospital-Management-System/
|
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |-- pages/
|   |   |-- services/
|   |   |-- assets/
|   |-- package.json
|
|-- backend/
|   |-- src/
|   |   |-- main/
|   |   |   |-- java/
|   |   |   |-- resources/
|   |-- pom.xml
|
|-- README.md
```

*This is a simplified overview of the project structure.*

## Installation and Setup

### Requirements

Install these tools before running the project:

- Java JDK
- Node.js and npm
- MySQL Server
- Git
- Ollama (for the AI assistant)

### Step 1: Clone the Repository

```bash
git clone https://github.com/AI-Hospital-Team/Ai-Powered-Smart-Hospital-Management-System.git
```

Open the project folder:

```bash
cd Ai-Powered-Smart-Hospital-Management-System
```

### Step 2: Configure MySQL

- Start MySQL Server.
- Create the required database.
- Configure database credentials in the backend application settings.

### Step 3: Start the Backend

Open a terminal:

```bash
cd backend
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

### Step 4: Start the Frontend

Open another terminal:

```bash
cd frontend
```

Install the required packages:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Step 5: Configure the AI Assistant

Install and start Ollama.

Download the Llama 3.2 model:

```bash
ollama pull llama3.2
```

Ensure Ollama is running and configured for the backend.

## Team Members

This project is developed by:

- **Radheshyam Subhash Wayal**
- **Prathmesh Gavram Panmand**

## Project Status

<badge>Ongoing Development</badge>

The project is currently under development.

New features, improvements, and fixes may be added.

## Disclaimer

The AI Health Assistant provides general informational responses only.

Always consult a qualified healthcare professional for medical advice.

## Feedback

Suggestions and feedback are welcome.