# SESSION-CHAT Real-time Web Chat app
A simple real-time global chat room.
Users can send text and image messages. All messages update instantly using Socket.io.

# TECHNOLOGIES 
Frontend: React + TypeScript + Vite + Axios
Backend: Node.js + Express + Socket.io + Multer + MongoDB
Database: MongoDB

# Backend install and start
cd backend 
npm install
npm run dev

# backend .env file needs -
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/session-chat

# Frontend install and start
cd frontend
npm install
npm run dev

# frontend .env file needs -
VITE_API_BASE_URL=http://localhost:4000

# Features
- Real-time messaging
- Image upload support
- Responsive UI
- Message history saved in MongoDB
- Simple username login



# NOTE
This version uses one shared global chat room. Uploaded images are stored locally in the backend {/uploads} folder.
This project is built only for asssignment demonstration.

AUTHOR
Saihari Vavilala
