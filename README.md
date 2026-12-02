# 🩸 Sweety — Blood Glucose Tracker

\<p align="center">   \<strong>A full-stack blood glucose tracking application built with React, TypeScript, Node.js, Express and PostgreSQL.\</strong> \</p>

\<p align="center">   \<a href="[https://blood-glucose-tracker1.vercel.app/](https://blood-glucose-tracker1.vercel.app/)">     \<strong>🌐 Live Application\</strong>   \</a>   \&nbsp; | \&nbsp;   \<a href="[https://github.com/sudhar04/Blood-Glucose-Tracker](https://github.com/sudhar04/Blood-Glucose-Tracker)">     \<strong>💻 GitHub Repository\</strong>   \</a> \</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)" />
&#x20; \<img src="[https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge\&logo=typescript\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white](https://img.shields.io/badge/Node.js-339933?style=for-the-badge\&logo=node.js\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white](https://img.shields.io/badge/Express-000000?style=for-the-badge\&logo=express\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge\&logo=postgresql\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge\&logo=tailwindcss\&logoColor=white)" />
\</p>

---

## 📖 About the Project

**Sweety** is a full-stack blood glucose tracking application designed to help users record, manage and monitor their daily blood glucose readings.

Users can record up to four glucose readings per day, manage their reading history, and view daily and monthly statistics through reports and charts.

The application includes secure authentication, user-specific data access, CSV import/export and a responsive interface for desktop, tablet and mobile devices.

## 🌐 Live Application

**Live URL:** [https://blood-glucose-tracker1.vercel.app/](https://blood-glucose-tracker1.vercel.app/)

**Frontend:** Vercel
**Backend:** Render
**Database:** PostgreSQL hosted on Neon

## ✨ Features

### 🔐 Authentication

- User registration with name, email and password.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- User-specific glucose records.

### 🩸 Blood Glucose Management

- Add glucose readings.
- View reading history.
- Edit existing readings.
- Delete readings.
- Record readings in mg/dL.

### 🕒 Daily Reading Slots

Users can record up to four readings per day:

- Morning (Fasting)
- After Breakfast
- After Lunch
- After Dinner

### ✅ Validation

- Glucose value is required.
- Glucose value must be a whole number between 40 and 600 mg/dL.
- Only one reading per time slot per day.
- Maximum four readings per day.
- Future dates are not allowed.

### 📊 Reports

**Daily Report**

- Highest reading.
- Lowest reading.
- Average reading, rounded to one decimal place.
- Number of readings.
- Individual readings and time slots.

**Month-to-Date Report**

- Readings from the first day of the selected month through the selected date.
- Highest, lowest and average readings.
- Total readings.

**Previous-Month Report**

- Readings for the entire previous calendar month.
- Highest, lowest and average readings.
- Total readings.

### 📈 Dashboard and Charts

- Glucose overview.
- Daily reading statistics.
- Latest reading information.
- Glucose trend visualization.
- Interactive charts using Recharts.

### 📁 CSV Import and Export

- Import glucose readings using CSV files.
- Export reading records as CSV.
- Manage reading data using CSV functionality.

### 📱 Responsive Design

- Desktop dashboard.
- Tablet-friendly layouts.
- Mobile-responsive interface.
- Responsive navigation, forms, tables and reports.

---

## 🛠️ Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS v4
- Axios
- React Router DOM
- Recharts
- Lucide React

### Backend

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- JWT
- bcrypt
- dotenv

### Deployment

- Vercel — Frontend hosting
- Render — Backend hosting
- Neon — PostgreSQL database hosting
- GitHub — Source code management

---

## 📂 Project Structure

```text
BGT/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   └── AddReadingModal.tsx
│   ├── context/
│   │   └── AuthContext.tsx
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Readings.tsx
│   │   ├── DailyReport.tsx
│   │   ├── MonthlyReport.tsx
│   │   └── PreviousMonthReport.tsx
│   ├── services/
│   │   ├── api.ts
│   │   ├── authService.ts
│   │   ├── glucoseService.ts
│   │   └── reportService.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── database/
│   └── package.json
│
├── docs/
│   └── screenshots/
│
├── .gitignore
├── .env.example
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following:

- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/sudhar04/Blood-Glucose-Tracker.git
```

### 2. Navigate to the Project

```bash
cd Blood-Glucose-Tracker
```

### 3. Install Frontend Dependencies

The React application is located in the project root.

```bash
npm install
```

### 4. Configure Backend Dependencies

```bash
cd server
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the `server/` directory.

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Use your own database connection string and a strong JWT secret. Never commit your actual `.env` file.

### 6. Start the Backend

From the `server/` directory:

```bash
npm run dev
```

Backend development URL:

```text
http://localhost:5000
```

### 7. Start the Frontend

Open another terminal in the project root:

```bash
npm run dev
```

Frontend development URL:

```text
http://localhost:5173
```

---

## 🗄️ Database Setup

Sweety uses PostgreSQL for storing user accounts and glucose readings.

1. Install PostgreSQL or create a hosted PostgreSQL database.
2. Create a database named `sweety_db` if using a local database.
3. Configure `DATABASE_URL` in `server/.env`.
4. Run the database initialization SQL script provided in the `server/database/` directory.

Example:

```sql
CREATE DATABASE sweety_db;
```

The database contains user and glucose-reading information, including user ownership, glucose values, reading slots, dates and timestamps.

---

## 🔑 Environment Variables

| Variable       | Description                            |
| -------------- | -------------------------------------- |
| `PORT`         | Backend server port                    |
| `DATABASE_URL` | PostgreSQL connection string           |
| `JWT_SECRET`   | Secret key used for JWT authentication |

See `.env.example` for the environment variable template.

---

## 🧪 Testing and Verification

The following application features should be tested:

- User registration and login.
- JWT authentication and protected routes.
- User data isolation.
- Add, view, edit and delete glucose readings.
- Glucose value validation.
- Duplicate time-slot prevention.
- Maximum four readings per day.
- Future-date validation.
- Daily report calculations.
- Month-to-date report calculations.
- Previous-month report calculations.
- CSV import and export.
- Responsive interface across devices.

*These are manual verification scenarios; automated test coverage should be documented separately if test files are added.*

---

## 📸 Application Screenshots

Add your actual application screenshots to `docs/screenshots/` and use the corresponding filenames below.

### 1. Dashboard



### 2. Login Page



### 3. Reading Management



### 4. Daily Report



### 5. Monthly Report



### 6. Mobile Responsive View



---

## 👤 Demo Account

Use the demo account created by the project's seed script.

| Field    | Value                                              |
| -------- | -------------------------------------------------- |
| Email    | `testuser@example.com`                             |
| Password | Confirm the password configured by the seed script |

**Note:** Verify the demo account can log in on the deployed application before sharing its credentials. Do not publish your personal account password or any production secrets.

---

## 🌱 Seed Data

The assignment requests a seed script that creates a demo user and sample glucose readings.

Run the seed command after confirming the actual script filename and command in the backend project.

The seed data should include:

- A demo user.
- Sample glucose readings.
- Different reading slots.
- Dates suitable for testing daily and monthly reports.

---

## 🚀 Future Improvements

- Pagination for reading history.
- Docker deployment.
- Automated reminders.
- Additional health insights.
- Doctor and patient management.
- Automated frontend and backend tests.

---

## 📝 Notes and Assumptions

- Each user can access only their own glucose readings.
- A maximum of four readings can be recorded per day.
- Each of the four daily time slots can have only one reading per date.
- Glucose values must be whole numbers between 40 and 600 mg/dL.
- Future reading dates are not permitted.
- Reports are calculated using the selected date and the corresponding calendar-month ranges.
- CSV import and export are provided for reading data.

**Future improvements:** With additional development time, I would add automated tests, pagination, Docker support and more advanced health insights.

**Medical Disclaimer:** Sweety is intended for recording and viewing glucose measurements. It is not intended to replace professional medical advice, diagnosis or treatment.

---

## 👨‍💻 Author

**Sudharsanan R**
Junior Full Stack Developer

- **Email:** [sudharsananr04@gmail.com](mailto\:sudharsananr04@gmail.com)
- **GitHub:** [https://github.com/sudhar04](https://github.com/sudhar04)
- **LinkedIn:** [https://linkedin.com/in/sudharsanan-r-developer](https://linkedin.com/in/sudharsanan-r-developer)
- **Portfolio:** [https://sudharsanan-portfolio.web.app/](https://sudharsanan-portfolio.web.app/)

---

\<p align="center">
&#x20; Built with ❤️ using React, TypeScript, Node.js, Express and PostgreSQL.
\</p>
