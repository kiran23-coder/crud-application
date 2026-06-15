# Apex CRM - Modern Client & Lead Management System

A premium Customer Relationship Management (CRM) application built using the MERN stack (MongoDB, Express, React, Node.js) styled with elegant Vanilla CSS (glassmorphism details, dark-mode first design, responsive grids, and micro-animations).

---

## Features

- **JWT-Based Authentication**: Secure User Registration and Login.
- **User-Scoped CRUD Operations**: Users only view, search, add, edit, or delete client profiles they created.
- **Dynamic Analytical Cards**: Pipeline valuation, total contacts, active accounts, and conversion rates recalculate in real-time.
- **Input Validation**: Backend validation with `express-validator` and frontend validations for email structures, required inputs, and negative pipeline numbers.
- **Advanced Control Filters**: Real-time searching by name/email, filtering by client status, and sorting.
- **Custom Modals**: Clean and accessible dialog fields for adding, editing, and deleting.
- **Responsive Layout**: Designed to look stunning on both mobile screens and large desktop layouts.

---

## Tech Stack

- **Frontend**: React (Vite template), Vanilla CSS, Lucide Icons, React Router DOM
- **Backend**: Node.js, Express.js, JWT, BcryptJS, Express Validator
- **Database**: MongoDB (Mongoose ODM)

---

## Folder Structure

```text
crud-application/
├── backend/
│   ├── config/             # Database connection configuration
│   ├── controllers/        # Route controllers (Auth & Clients)
│   ├── middleware/         # Auth verification middleware (JWT)
│   ├── models/             # Mongoose schemas (User & Client)
│   ├── routes/             # Express API endpoints
│   ├── .env                # Environmental secrets
│   ├── package.json        # Backend scripts & packages
│   └── server.js           # Server startup script
│
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI elements (Navbar, Table, Modals)
│   │   ├── context/        # React Context (AuthContext session manager)
│   │   ├── pages/          # Full page views (Login, Register, Dashboard)
│   │   ├── App.jsx         # Router & Auth state gates
│   │   ├── App.css         # Empty (all styles globally configured)
│   │   ├── index.css       # Core premium glassmorphism styling
│   │   └── main.jsx        # App mounting point
│   ├── index.html          # Outfit & Inter fonts viewport config
│   ├── package.json        # Frontend scripts & packages
│   └── vite.config.js      # Vite project bundler settings
│
└── README.md               # User guide documentation
```

---

## Setup & Execution Instructions

### Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** (local service running or Atlas URI connection string)

### 1. Database Check
Confirm that your MongoDB service is running locally. By default, the app is configured to connect to:
`mongodb://localhost:27017/crm_crud`

### 2. Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the backend package dependencies:
   ```bash
   npm install
   ```
3. Create/verify the `.env` file in the `backend/` directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/crm_crud
   JWT_SECRET=super_secret_jwt_key_123_abc
   JWT_EXPIRE=30d
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *You should see output indicating `Server running in development mode on port 5000` and `MongoDB Connected: localhost`.*

### 3. Frontend Setup
1. Open a second terminal window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the frontend package dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *Vite will compile and serve the frontend, typically at `http://localhost:5173/`.*

### 4. Running the App
Once both servers are running, open your web browser and navigate to:
**`http://localhost:5173`**

You will be redirected to the Login page. Click on **Sign Up** to create an account, then start managing your client relationships!
