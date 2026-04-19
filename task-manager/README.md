


# 🗂️ Task Manager (Realtime Kanban App)

## 📌 Overview

This **Task Manager** is a modern, real-time productivity application built with a **React + Firebase + Node.js** stack. It provides a Kanban-style interface for managing tasks with seamless synchronization across devices, secure authentication, and a highly responsive UI.

---

## 🚀 Key Features

* 🔄 **Real-time Task Syncing**
  Tasks update instantly across all active sessions using Firebase Firestore real-time listeners.

* 🔐 **Secure Authentication**
  Google Sign-in powered by Firebase Authentication.

* 📊 **Kanban-style Dashboard**
  Tasks are organized into columns:

  * To Do
  * In Progress
  * Completed

* 🎨 **Personalized Categories**
  Create and manage custom categories with unique colors and labels.

* ⚡ **Priority Tracking**
  Tasks include visual indicators for:

  * Low
  * Medium
  * High priority

* 📱 **Responsive UI**
  Optimized for both desktop and mobile devices with a clean, utility-first design.

* 🛡️ **Bulletproof Security**
  Firestore security rules ensure users can only access their own data.

---

## 🛠️ Tech Stack

### Frontend

* React 19
* TypeScript
* Firebase SDK

### Backend

* Node.js
* Express.js *(Runs on Port 3000)*

### Database

* Firebase Firestore *(Region: asia-southeast1 - Singapore)*

### Authentication

* Firebase Authentication (Google Sign-in)

---

## 📂 Project Structure

```id="6xw8m9"
task-manager/
│── client/                 # React frontend (TypeScript)
│── server/                 # Node.js + Express backend
│   ├── routes/             # API routes
│   ├── controllers/        # Business logic
│── firebase/               # Firebase configuration
│── public/                 # Static assets
│── .env                    # Environment variables
│── package.json
│── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```id="c9v2qk"
git clone https://github.com/your-username/task-manager.git
cd task-manager
```

### 2️⃣ Install Dependencies

```id="zz3m2p"
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

---

### 3️⃣ Environment Variables

Create a `.env` file in both **server** and **client** directories.

#### Backend (`/server/.env`)

```id="hz4t9q"
PORT=3000
```

#### Frontend (`/client/.env`)

```id="l2pw8x"
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

---

### 4️⃣ Run the Application

```id="6qum4n"
# Start backend
cd server
npm start

# Start frontend
cd ../client
npm run dev
```

---

## 🌐 Application Flow

1. User logs in via Google Authentication
2. Tasks are fetched from Firestore in real-time
3. UI updates instantly on any change
4. Data is secured per user via Firestore rules

---

## 📡 Core Functionalities

| Feature         | Description                                        |
| --------------- | -------------------------------------------------- |
| Task CRUD       | Create, update, delete tasks                       |
| Categories      | Custom tagging system                              |
| Real-time Sync  | Instant updates via Firestore listeners            |
| Priority Levels | Visual importance indicators                       |
| Kanban Board    | Drag-and-drop task organization *(if implemented)* |

---

## 🔐 Security

* Firestore rules enforce:

  * User-based data isolation
  * Authenticated access only
* Firebase Auth ensures secure login via Google

---

## 🧪 Testing

* Use Firebase Emulator Suite *(optional)*
* Test APIs with Postman or Thunder Client

---

## 🧭 Admin Access

To manage database, authentication, and rules:

👉 Visit the **Firebase Console**
https://console.firebase.google.com/

---

## 📸 Screenshots

*Add UI screenshots here (Kanban board, login screen, etc.)*

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`feature/your-feature`)
3. Commit your changes
4. Push to GitHub
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 📬 Contact

* GitHub: https://github.com/your-username
* Email: [your-email@example.com](mailto:your-email@example.com)

---

## ⭐ Acknowledgements

* Firebase for real-time database & authentication
* React ecosystem
* Open-source contributors

---

> Built for speed, simplicity, and real-time productivity ⚡

