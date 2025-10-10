# ! INSY7314 PART 2 !

# Customer International Payment App

This is a simple **Customer International Payment system** built with **React** for the frontend and **Node.js, Express, and MongoDB** for the backend.  
The app allows users to **register** and **log in** securely. Passwords are hashed with **bcrypt** before storing them in the database.

---

## Features

- User registration with **email and strong password validation**  
- User login with **secure password verification**  
- Frontend validation for email and password format  
- Backend validation and database checks for duplicate emails  
- Displays **success** and **error messages** for feedback  
- Switchable **Login** and **Register** forms  

---

## Getting Started

### Prerequisites

- Node.js installed  
- MongoDB running locally or a cloud MongoDB URI  
- npm or yarn installed  

---

### Setup

**Clone the repository**
git clone repo
cd frontend
Install frontend dependencies

bash
Copy code
npm install
Install backend dependencies

cd ../backend
npm install
npm start
The backend will run on http://localhost:5000

Start the frontend

cd ../frontend
npm start
The frontend will run on http://localhost:3000

Available Scripts
Frontend
npm start — Runs the app in development mode

npm run build — Builds the app for production

npm test — Runs tests

npm run eject — Ejects the app (one-way operation)

Backend
npm run dev — Starts the backend with nodemon for automatic reload

# How It Works
1. User Registration

User enters email and password on the frontend.

Frontend validates the input and sends it to /api/auth/register.

Backend checks for duplicates, hashes the password, and stores the user in MongoDB.

Success or error message is sent back to the frontend.

2. User Login

User enters email and password on the frontend.

Frontend validates the input and sends it to /api/auth/login.

Backend checks credentials and compares the password using bcrypt.

Success or error message is sent back to the frontend.

# Form Switching

Users can toggle between Login and Register forms using buttons at the top of the frontend.

# Youtube Link: 
https://youtu.be/QN4pzBZzm90?si=RrebUGoFqmBAzzze
