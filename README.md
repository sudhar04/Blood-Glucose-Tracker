
# 🩸 Sweety — Blood Glucose Tracker

<p align="center">
  <strong>A responsive blood glucose tracking application built with React, TypeScript, Node.js, Express and PostgreSQL.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
</p>

---

## 📖 About the Project

**Sweety** is a blood glucose tracking application designed to help users record, manage and monitor their daily blood glucose readings.

Users can record glucose readings across four daily time slots, view their reading history, and monitor glucose statistics through daily and monthly reports.

The application provides a responsive interface and a secure backend with user authentication and individual data access.

---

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
- Record readings in mg/dl.

### 🕒 Daily Reading Slots

Users can record up to four readings per day:

- Morning (Fasting)
- After Breakfast
- After Lunch
- After Dinner

### ✅ Validation

- Glucose value is required.
- Glucose value must be a whole number between 40 and 600 mg/dl.
- Only one reading per time slot per day.
- Maximum four readings per day.
- Future dates are not allowed.

### 📊 Reports

#### Daily Report
- Highest reading.
- Lowest reading.
- Average reading.
- Number of readings.
- Individual readings and time slots.

#### Month-to-Date Report
- Report from the first day of the selected month through the selected date.
- Highest, lowest and average readings.
- Total readings.

#### Previous-Month Report
- Report covering the entire previous calendar month.
- Highest, lowest and average readings.
- Total readings.

### 📱 Responsive Design
- Desktop dashboard.
- Tablet-friendly layout.
- Mobile-responsive interface.

---

## 🛠️ Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- Recharts
- Lucide React

### Backend
- Node.js
- Express.js
- PostgreSQL
- JWT
- bcrypt
- dotenv

---

## 📂 Project Structure

```text
BGT/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── layouts/
│       ├── pages/
│       ├── services/
│       ├── utils/
│       ├── App.tsx
│       ├── App.css
│       ├── index.css
│       └── main.tsx
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── database/
│   └── package.json
│
├── .gitignore
├── README.md
└── .env.example
```

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/sweety-glucose-tracker.git
```

### 2. Navigate to the Project

```bash
cd BGT
```

---

## 💻 Frontend Setup

### Navigate to the client folder

```bash
cd client
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Frontend will run at:

```text
http://localhost:5173
```

---

## 🖥️ Backend Setup

### Navigate to the server folder

```bash
cd server
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file in the server directory.

```env
PORT=5000
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/sweety_db
JWT_SECRET=your_secret_key
```

### Start the backend server

```bash
npm run dev
```

Backend will run at:

```text
http://localhost:5000
```

---

## 🗄️ Database Setup

1. Install PostgreSQL.
2. Create a database named `sweety_db`.
3. Configure your database connection in the server `.env` file.
4. Run the database initialization script.

```sql
CREATE DATABASE sweety_db;
```

The application database tables will be initialized using the project's database setup scripts.

---

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret key used for JWT authentication |

Refer to `.env.example` for the required environment configuration.

---

## 🧪 Testing

Testing will cover:

- User registration.
- User login.
- Authentication.
- Adding glucose readings.
- Editing readings.
- Deleting readings.
- Glucose validation.
- Duplicate time-slot prevention.
- Maximum daily reading validation.
- Future date validation.
- Daily report calculations.
- Month-to-date report calculations.
- Previous-month report calculations.
- User data isolation.

---

## 📸 Screenshots

### Dashboard

<!-- Add your dashboard screenshot here -->

### Reading Management

<!-- Add your reading management screenshot here -->

### Reports

<!-- Add your reports screenshot here -->

---

## 🚀 Future Improvements

- Glucose trend charts.
- Pagination for reading history.
- Docker deployment.
- Automated reminders.
- Additional health insights.
- Doctor and patient management.

---

## 📝 Notes

- This project was developed as part of a Junior Full Stack Developer technical assessment.
- The application is intended for tracking and viewing recorded glucose measurements.
- It is not intended to replace professional medical advice, diagnosis or treatment.
- Assumptions and limitations will be documented as the project progresses.

---

## 👨‍💻 Author

**Sudharsanan R**

Junior Full Stack Developer

- GitHub: [github.com/sudhar04](https://github.com/sudhar04)
- LinkedIn: [linkedin.com/in/sudharsanan-r-developer](https://linkedin.com/in/sudharsanan-r-developer)

---

<p align="center">
  Built with ❤️ using React, TypeScript, Node.js and PostgreSQL.
</p>

