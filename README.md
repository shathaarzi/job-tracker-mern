# Job Application Tracker (MERN Stack)

A full-stack **Job Application Tracker** built with **MongoDB, Express.js, React.js, and Node.js** to help job seekers and interns organize their applications, track interview stages, and manage application statuses in one place.

---

## Problem Statement

Students and freshers applying to multiple internships and jobs often lose track of where they applied, which role they applied for, and their current status (Applied, Interview, Offer, Rejected). This application solves that by providing user-authenticated personal dashboards with full CRUD workflows, search, and status filtering.

---

## Features & Functionality

- **User Registration & Validation**:
  - Validates full name (minimum 3 characters), username (unique, min 3 chars), valid email format, age (18–65), phone number (exact 10 digits), and password (min 6 chars).
  - Passwords are securely hashed using `bcryptjs`.
- **User Login & JWT Authentication**:
  - Authenticates username & password and returns `{ success: true, token, user }`.
  - Protects all application routes using Bearer JWT tokens so each user only accesses their own data.
- **Application Management (CRUD)**:
  - Add new job applications with company name, role, description/notes, applied date, and status.
  - Update application status inline (`Applied`, `Interview`, `Offer`, `Rejected`).
  - Delete applications.
- **Search, Filter & Summary Metrics**:
  - Summary cards showing Total, Applied, Interview, and Offer counts.
  - Search by company name, role, or description, and filter by status.
- **Error Handling**:
  - Centralized Express error middleware for Mongoose validation errors (400), duplicate email/username (409), invalid/missing JWT (401), and 404 routes.

---

## Technologies Used

- **Frontend**: React.js, Vite, CSS3
- **Backend**: Node.js, Express.js, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `cors`, `dotenv`
- **Database**: MongoDB Atlas with Mongoose ODM

---

## Application Architecture

```text
job-tracker-mern/
├── backend/
│   ├── package.json
│   └── src/
│       ├── config/db.js                  # MongoDB Atlas connection
│       ├── models/
│       │   ├── User.js                   # User schema & field validations
│       │   └── Application.js            # Application schema & status enum
│       ├── middleware/
│       │   ├── auth.js                   # JWT verification middleware
│       │   └── errorHandler.js           # Centralized validation & HTTP errors
│       ├── controllers/
│       │   ├── authController.js         # Register & Login logic
│       │   └── applicationController.js  # CRUD + summary counts
│       ├── routes/
│       │   ├── authRoutes.js
│       │   └── applicationRoutes.js
│       └── server.js                     # Express app & server startup
├── frontend/
│   ├── vite.config.js                    # Proxies /api requests to port 5000
│   └── src/
│       ├── api/client.js                 # Fetch wrapper with JWT header
│       ├── components/
│       │   ├── AuthPage.jsx              # Login & Register forms
│       │   └── Dashboard.jsx             # Summary cards, add form, filter & list
│       ├── App.jsx
│       └── index.css
└── screenshots/
```

---

## Setup & Installation Instructions

### Prerequisites
- Node.js (v18+) and npm
- A MongoDB Atlas cluster (or local MongoDB URI)

### 1. Clone the repository
```bash
git clone <your-public-github-repo-url>
cd job-tracker-mern
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `backend/.env` file:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/jobtracker?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret
CLIENT_ORIGIN=http://localhost:5173
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

---

## Instructions to Run the Application

Open two terminals:

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```
Server runs on `http://localhost:5000`.

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## Screenshots

![Login Screen](screenshots/auth.jpeg)
![Register Screen](screenshots/reg.jpeg)
![Dashboard](screenshots/Dashboard.jpeg)

---

## Known Limitations

- **Password Reset**: Email-based Forgot Password / reset flow is not implemented (requires SMTP configuration).
- **Pagination**: All user applications are loaded at once; pagination would be added for larger datasets.

---

## AI Development Experience (Code0 VS Code Extension)

During development, I used the **Code0 (`frigga.code0`)** VS Code extension for the following tasks:

1. **Mongoose Schema & Validation Review (`User.js` & `Application.js`)**
   - *How Code0 helped*: Reviewed schema field constraints for minimum name length, age range (18–65), exact 10-digit phone regex, and status enum values.
   - *Independently verified*: Tested invalid inputs (e.g., 9-digit phone number, short name) through the Register UI and confirmed the API returned HTTP 400 validation messages.
   - *Outcome*: Clean, reliable database validation on both frontend and backend.

2. **JWT Authentication & Route Protection (`authController.js` & `auth.js`)**
   - *How Code0 helped*: Assisted in understanding how `bcryptjs` password hashing, JWT token generation on login, and `Bearer` token verification work together.
   - *Independently verified*: Tested calling `/api/applications` without a token (confirmed HTTP 401) and verified that logging in returns `{ success: true, token, user }`.
   - *Outcome*: Secure user-scoped application data.

3. **Centralized Error Handling (`errorHandler.js`)**
   - *How Code0 helped*: Helped structure centralized handling for Mongoose `ValidationError`, `CastError`, and MongoDB duplicate key (`11000`) errors.
   - *Independently verified*: Attempted registering with an existing username/email and confirmed a clean `409` JSON error instead of a server crash.
   - *Outcome*: Predictable, user-friendly API error responses.

4. **Frontend API Integration & Debugging (`client.js` & `Dashboard.jsx`)**
   - *How Code0 helped*: Assisted in structuring the `fetch` wrapper with automatic `Authorization` headers and state updates after CRUD actions.
   - *Independently verified*: Tested creating, filtering, updating status, and deleting applications in the browser and verified persistence in MongoDB Atlas after page refresh.
   - *Outcome*: Functional, responsive React UI connected to MongoDB Atlas.