# 📝 Task Manager Backend (Node.js + Express + MongoDB)

This is a **Task & Project Management Backend** built with **Node.js, Express, and MongoDB**.
It includes **authentication, role-based access control (RBAC), user management, projects, and tasks**.
This project was developed as part of an **internship recruitment task**.

---

## 🚀 Features

* **Authentication**

  * Register users (Admin / User)
  * Login and issue JWT token
* **User Management**

  * List all users (admin only)
* **Projects**

  * Create project (admin only)
  * List projects a user is part of
  * Add members to a project (admin only)
* **Tasks**

  * Create task under a project (admin only)
  * List all tasks in a project
  * Update a task (admin can update all, member only status)
  * Delete a task (admin only)

---

## 🛠 Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose
* **Authentication:** JWT (JSON Web Token)
* **Tools:** Postman (for API testing), Nodemon (for development)

---

## ⚙️ Setup Instructions

### 1. Clone Repository

```bash
git clone https://github.com/<your-username>/NotesManagerBackend.git
cd NotesManagerBackend/backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the `backend/` folder using `.env.example` as a reference:

📂 **backend/.env**

```env
PORT=7000
MONGO_URI=mongodb://localhost:27017/wise360
JWT_SECRET=your_jwt_secret_here
```

### 4. Run the Server

```bash
npm start
```

Server runs at:

```
http://localhost:7000
```

---

## 📌 API Endpoints

### Authentication

* **Register** → `POST /api/auth/register`
* **Login** → `POST /api/auth/login` → returns JWT token

### Users

* **List all users** (Admin only) → `GET /api/users`

### Projects

* **Create project** (Admin only) → `POST /api/projects`
* **List projects** (User’s projects) → `GET /api/projects`
* **Add member to project** (Admin only) → `POST /api/projects/:id/members`

### Tasks

* **Create task** (Admin only) → `POST /api/tasks/:projectId/tasks`
* **List tasks in project** → `GET /api/tasks/:projectId/tasks`
* **Update task**

  * Admin → full update
  * Member → status only
  * Endpoint: `PUT /api/tasks/:id`
* **Delete task** (Admin only) → `DELETE /api/tasks/:id`

---

## 🔑 Authentication

All protected routes require a valid **JWT token**.

Send it in **Headers**:

```
Authorization: Bearer <your-token>
```

---

## 🧪 Testing

Use **Postman** or any API client.
A Postman collection with all endpoints is included in the repo (if available).

---

## 👨‍💻 Author

**Daniyal Khan**
This project was built as part of an internship recruitment task.
