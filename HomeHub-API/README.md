# 🏠 Backend API

This is the backend server for the application. It handles authentication, house listings, dashboard data, and contact submissions.

---

## 📁 Project Structure

```
/backend
│
├─ /src
│   ├─ /controllers
│   │    ├─ houseController.js
│   │    ├─ userController.js
│   │    ├─ dashboardController.js
│   │    └─ contactController.js
│   ├─ /models
│   │    ├─ index.js
│   │    ├─ House.js
│   │    └─ User.js
│   ├─ /routes
│   │    ├─ houseRoutes.js
│   │    ├─ userRoutes.js
│   │    ├─ dashboardRoutes.js
│   │    └─ contactRoutes.js
│   ├─ /middleware
│   │    └─ auth.js
│   └─ /utils
│        └─ validators.js
│
├─ server.js
├─ package.json
└─ .env
```

---

## 📂 Folder Explanation

### `/src`
Contains the main application source code.

---

### `/controllers`
Contains the application logic.  
Controllers handle incoming requests and return responses.

- **houseController.js** → House-related operations  
- **userController.js** → User authentication and management  
- **dashboardController.js** → Dashboard data handling  
- **contactController.js** → Contact form handling  

---

### `/models`
Defines database schemas and manages database connection.

- **index.js** → Database connection setup  
- **House.js** → House data schema  
- **User.js** → User data schema  

---

### `/routes`
Defines API endpoints and connects them to controllers.

- **houseRoutes.js**  
- **userRoutes.js**  
- **dashboardRoutes.js**  
- **contactRoutes.js**

---

### `/middleware`
Contains middleware functions.

- **auth.js** → Authentication middleware (protects private routes)

---

### `/utils`
Reusable helper functions.

- **validators.js** → Input validation logic

---

## 🚀 Main Files

### `server.js`
Entry point of the application.  
Starts the server, connects to the database, and loads routes.

### `package.json`
Contains:
- Project metadata  
- Dependencies  
- Scripts  

### `.env`
Stores environment variables such as:

```
DB_URI=your_database_url
JWT_SECRET=your_secret_key
PORT=5000
```

⚠️ Do not commit this file to version control.

---

## 🔁 Request Flow

1. Client sends a request  
2. Route receives it  
3. Middleware runs (if applied)  
4. Controller processes the request  
5. Model interacts with the database  
6. Response is returned to the client  

---

## 🛠 Installation

```
npm install
```

---

## ▶️ Run the Server

```
npm start
```

Or (if using nodemon):

```
npm run dev
```

---

## 🔐 Environment Setup

Create a `.env` file in the root directory:

```
DB_URI=your_database_connection
JWT_SECRET=your_secret
PORT=5000
```

---

## 📌 Features

- User Authentication  
- Protected Routes  
- CRUD Operations for Houses  
- Dashboard Data Handling  
- Contact Form Processing  
- Input Validation  
- Middleware-based Security  