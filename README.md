# 🏦 Bank Management System (ATM)

A full-stack Banking Management System converted from a Java Swing desktop application into a modern web application.

The application provides essential ATM banking operations through a React-based frontend, Spring Boot REST APIs, and a MySQL database.

## 🚀 Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, React Router |
| Backend | Java 17, Spring Boot 3 |
| ORM | Spring Data JPA, Hibernate |
| Database | MySQL 8 |
| API | REST API |
| Security | BCrypt Password Hashing, Token-based Authentication |
| Build Tools | Maven, npm |

## ✨ Features

- User Registration with a multi-step signup process
- Secure Login using Card Number and PIN
- Account Creation
- Cash Deposit
- Cash Withdrawal
- Fast Cash Withdrawal
- Balance Enquiry
- PIN Change
- Mini Statement
- Transaction History
- Session Management
- Server-side Validation
- Responsive ATM Interface

## 📁 Project Structure

```text
bank-management-system/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   └── pom.xml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   └── pages/
│   ├── package.json
│   └── vite.config.js
│
├── database/
│   └── schema.sql
│
└── README.md
```

## ⚙️ Requirements

Install the following software before running the project:

- Java JDK 17 or higher
- Apache Maven 3.9+
- Node.js 18+
- npm
- MySQL 8
- Git

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/nirmaldarbar/Banking-Management-System.git
```

```bash
cd Banking-Management-System
```

### 2. Database Configuration

Make sure MySQL Server is running.

Database name:

```sql
bankSystem
```

The application is configured to create the required tables on startup.

Update your database credentials in:

```text
backend/src/main/resources/application.properties
```

Alternatively, configure environment variables in Windows CMD:

```cmd
set DB_USERNAME=root
set DB_PASSWORD=your_mysql_password
```

Never commit real database passwords or credentials to GitHub or GitLab.

### 3. Run the Spring Boot Backend

Open a terminal:

```cmd
cd backend
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 4. Run the React Frontend

Open another terminal:

```cmd
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Open the frontend URL in your browser to use the application.

## 🔄 Application Flow

1. User opens the banking application.
2. User registers through the multi-step signup process.
3. The system generates a Card Number and PIN.
4. User logs in using their banking credentials.
5. User accesses the ATM dashboard.
6. User can deposit, withdraw, check balance, change PIN, and view mini statements.

## 🔐 Security Improvements

The application includes several security and validation improvements:

- BCrypt hashing for PIN storage.
- Parameterized database queries through Spring Data JPA.
- Token-based authentication.
- Session expiration after inactivity.
- Server-side transaction validation.
- Transactional withdrawal processing.
- Prevention of negative or excessive withdrawal amounts.
- Account identification using Card Number.

## 🔌 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/signup/form-number` | Generate signup form number |
| POST | `/api/signup/personal` | Save personal details |
| POST | `/api/signup/additional` | Save additional details |
| POST | `/api/signup/account` | Create bank account |
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/logout` | User logout |
| GET | `/api/account/balance` | Check account balance |
| POST | `/api/account/deposit` | Deposit money |
| POST | `/api/account/withdraw` | Withdraw money |
| POST | `/api/account/change-pin` | Change PIN |
| GET | `/api/account/mini-statement` | View mini statement |

**Authentication:** Protected account endpoints require the token in the request header:

```http
Authorization: Bearer YOUR_TOKEN
```

## 🏗️ Production Build

### Frontend

```bash
cd frontend
npm run build
```

Production files will be generated inside:

```text
frontend/dist/
```

### Backend

```bash
cd backend
mvn clean package
```

The generated JAR file will be available inside:

```text
backend/target/
```

## 📱 Responsive Design

The application preserves the original ATM interface and provides an adaptive layout for different screen sizes.

## 🔮 Future Enhancements

- Email and SMS notifications
- Admin Dashboard
- PDF Mini Statement Download
- Advanced Transaction Reports
- Docker Deployment
- Automated Testing
- CI/CD Pipeline

## 👨‍💻 Author

**Nirmal Darbar**

Java Full Stack Developer

- GitHub: https://github.com/nirmaldarbar
- GitLab: https://gitlab.com/nirmaldarbar7754

---

⭐ If you find this project useful, consider giving it a star!

**Project:** Bank Management System (ATM)  
**Backend:** Java + Spring Boot  
**Frontend:** React.js  
**Database:** MySQL
