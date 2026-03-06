<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Socket.IO-4.8-010101?style=for-the-badge&logo=socket.io&logoColor=white" alt="Socket.IO" />
  <img src="https://img.shields.io/badge/License-ISC-blue?style=for-the-badge" alt="License" />
</p>

# 💬 My Chat — Real-Time Chat Application

A **full-stack, real-time chat application** built with React 19 and Node.js. Features instant messaging via WebSockets, Google OAuth authentication, user profiles with image uploads, online presence tracking, typing indicators, and a modern responsive UI with dark/light theme support.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **Google OAuth Login** | Secure one-click authentication via Google |
| 💬 **Real-Time Messaging** | Instant message delivery powered by Socket.IO |
| 🟢 **Online Presence** | See who's online in real time |
| ⌨️ **Typing Indicators** | Know when someone is typing a response |
| ✅ **Read Receipts** | Messages marked as seen when read |
| 📎 **Image Sharing** | Send and receive images in conversations |
| 🌗 **Dark / Light Theme** | Toggle between dark and light mode |
| 😀 **Emoji Picker** | Rich emoji support in messages |
| 👤 **User Profiles** | Customizable profiles with avatar uploads |
| 📱 **Responsive Design** | Optimized for desktop & mobile devices |
| ⚡ **Loading Skeletons** | Smooth loading states for better UX |

---

## 🛠️ Tech Stack

### Frontend — `my-chat/`

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [React Router v7](https://reactrouter.com/) | Client-side routing |
| [Zustand](https://zustand-demo.pmnd.rs/) | Lightweight state management |
| [Socket.IO Client](https://socket.io/) | Real-time WebSocket communication |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | Animations & transitions |
| [Emoji Picker React](https://www.npmjs.com/package/emoji-picker-react) | Emoji selection UI |
| [Lucide React](https://lucide.dev/) | Icon library |
| [Axios](https://axios-http.com/) | HTTP client |
| [React Hot Toast](https://react-hot-toast.com/) | Toast notifications |

### Backend — `my-chat-backend/`

| Technology | Purpose |
|---|---|
| [Express.js](https://expressjs.com/) | Web server framework |
| [MongoDB + Mongoose](https://mongoosejs.com/) | Database & ODM |
| [Socket.IO](https://socket.io/) | Real-time WebSocket server |
| [JSON Web Tokens](https://jwt.io/) | Authentication tokens |
| [Google Auth Library](https://github.com/googleapis/google-auth-library-nodejs) | Google OAuth verification |
| [Multer](https://github.com/expressjs/multer) | File upload handling |
| [bcrypt](https://www.npmjs.com/package/bcrypt) | Password hashing |
| [cookie-parser](https://www.npmjs.com/package/cookie-parser) | Cookie management |

---

## 📁 Project Structure

```
project-4/
├── my-chat/                    # React frontend
│   ├── public/
│   └── src/
│       ├── components/         # Reusable UI components
│       │   ├── ChatContainer.js
│       │   ├── ChatHeader.js
│       │   ├── MessageInput.js
│       │   ├── MessageSkeleton.js
│       │   ├── GoogleSignIn.js
│       │   ├── Navbar.js
│       │   ├── Footer.js
│       │   ├── ToogleTheme.js
│       │   ├── NoChatSelected.js
│       │   ├── sidebar/
│       │   └── profile/
│       ├── pages/              # Route-level pages
│       │   ├── LoginPage.js
│       │   ├── Chat.js
│       │   ├── Profile.js
│       │   ├── Settings.js
│       │   └── Dashboard.js
│       ├── store/              # Zustand state stores
│       │   ├── useAuthStore.js
│       │   └── useChatStore.js
│       ├── services/           # API & socket services
│       ├── context/            # React context providers
│       └── utils/              # Helper utilities
│
├── my-chat-backend/            # Node.js backend
│   ├── uploads/                # Uploaded files directory
│   └── src/
│       ├── server.js           # Express app entry point
│       ├── db.js               # MongoDB connection config
│       ├── db/                 # Mongoose models
│       │   ├── User.js
│       │   ├── UserProfile.js
│       │   ├── ChatRoom.js
│       │   └── message.model.js
│       ├── controllers/        # Route handlers
│       │   ├── authConroller.js
│       │   └── message.controller.js
│       ├── routes/api/         # API route definitions
│       │   ├── auth.js
│       │   ├── profile.js
│       │   ├── message.route.js
│       │   └── chatRoomRoutes.js
│       ├── middleware/         # Express middleware
│       ├── lib/
│       │   └── socket.js      # Socket.IO server setup
│       ├── seeds/              # Database seed scripts
│       └── utils/              # Backend utilities
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ — [Download](https://nodejs.org/)
- **MongoDB Atlas** account — [Sign up](https://www.mongodb.com/cloud/atlas)
- **Google Cloud Console** project with OAuth 2.0 credentials — [Setup guide](https://console.cloud.google.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/project-4.git
cd project-4
```

### 2. Setup the Backend

```bash
cd my-chat-backend
npm install
```

Create a `.env` file in `my-chat-backend/`:

```env
PORT=8080
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/my-chat?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

Start the backend:

```bash
# Development (with hot-reload)
npm run dev

# Production
npm start
```

### 3. Setup the Frontend

```bash
cd my-chat
npm install
```

Start the frontend:

```bash
npm start
```

The app will be available at **http://localhost:3000** and the API server at **http://localhost:8080**.

---

## 🔌 API Endpoints

### Authentication — `/auth`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/google` | Google OAuth login/signup |

### User Profiles — `/user`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/user/profile` | Get current user profile |
| `PUT` | `/user/profile` | Update user profile |
| `POST` | `/user/upload` | Upload profile image |
| `GET` | `/user/users` | List all users |

### Messages — `/messages`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/messages/:userId` | Get conversation with a user |
| `POST` | `/messages/send/:receiverId` | Send a message |

---

## 🔄 Real-Time Events (Socket.IO)

| Event | Direction | Description |
|---|---|---|
| `send-message` | Client → Server | Send a new message |
| `receive-message` | Server → Client | Receive an incoming message |
| `getOnlineUsers` | Server → Client | Broadcast list of online user IDs |
| `typing` | Client → Server | Notify that user is typing |
| `user-typing` | Server → Client | Broadcast typing indicator |
| `stop-typing` | Client → Server | Notify that user stopped typing |
| `user-stop-typing` | Server → Client | Broadcast stop-typing indicator |
| `message seen` | Client → Server | Mark a message as read |
| `message updated` | Server → Client | Broadcast updated message (read receipt) |

---

## 🎨 Screenshots

> _Add screenshots of your application here to showcase the UI._
>
> ```
> ![Login Page](./screenshots/login.png)
> ![Chat Interface](./screenshots/chat.png)
> ![Profile Page](./screenshots/profile.png)
> ```

---

## 🧪 Available Scripts

### Frontend (`my-chat/`)

| Command | Description |
|---|---|
| `npm start` | Starts dev server on port 3000 |
| `npm run build` | Creates optimized production build |
| `npm test` | Runs test suite |

### Backend (`my-chat-backend/`)

| Command | Description |
|---|---|
| `npm run dev` | Starts dev server with nodemon |
| `npm start` | Starts production server |

---

## 🌐 Deployment

The backend is configured to serve the frontend's production build as static files:

1. Build the frontend:
   ```bash
   cd my-chat
   npm run build
   ```

2. Copy/move the `build/` folder into `my-chat-backend/`:
   ```bash
   cp -r build ../my-chat-backend/
   ```

3. Start the backend — it will serve both the API and the React app:
   ```bash
   cd my-chat-backend
   npm start
   ```

> The server serves static files from `build/` and handles React Router fallback for client-side routes.

---

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch — `git checkout -b feature/amazing-feature`
3. **Commit** your changes — `git commit -m 'Add amazing feature'`
4. **Push** to the branch — `git push origin feature/amazing-feature`
5. **Open** a Pull Request

---

## 📄 License

This project is licensed under the **ISC License**.

---

## 👨‍💻 Author

**Kannan S**

---

<p align="center">
  Built with ❤️ using React & Node.js
</p>