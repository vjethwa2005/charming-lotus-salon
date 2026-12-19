# Charming Lotus Salon

A full-stack salon website developed for Charming Lotus Salon to establish an online presence and provide customers with a convenient appointment-booking experience.

## Live Website

[Visit Charming Lotus Salon](YOUR_VERCEL_FRONTEND_URL)

## Features

- Responsive design for desktop, tablet and mobile devices.
- User registration and login.
- Browse available salon services.
- Online appointment booking.
- View and manage appointments.
- Admin dashboard for appointment management.
- Contact section for customer enquiries.

## Tech Stack

**Frontend**
- React.js
- TypeScript
- Tailwind CSS
- React Router
- Framer Motion

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

**Deployment**
- Vercel – Frontend
- Render – Backend
- MongoDB Atlas – Database

## Project Structure

```text
charming-lotus-salon/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── main.tsx
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/vjethwa2005/charming-lotus-salon.git
cd charming-lotus-salon
```

### 2. Backend Setup

```bash
cd backend
npm install
npm start
```

Create a `.env` file in the backend directory and configure the required environment variables, including your MongoDB connection string and JWT secret.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Configure the required environment variables before running the application.

Do not commit sensitive credentials, database connection strings or `.env` files to GitHub.

## Project Details

**Project Type:** Client Project  
**Client:** Charming Lotus Salon

Developed as a full-stack web application to improve the salon's online presence and simplify appointment management for customers and administrators.

## Future Enhancements

- Online payment integration.
- Email and SMS appointment notifications.
- Improved appointment availability management.
- Admin analytics and reporting.

## Author

Developed by [Your Name]
