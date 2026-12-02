# 🔐 Secure Connect & Communication Platform

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white)](https://socket.io/)

> **Course:** Web Dev III  
> **Lab:** 4 – Secure Connect and Communication Platform  
> **Marks:** 2.5  
> **Mode:** 100% In-Class Practical

A secure, full-stack Node.js backend that provides **authentication, protected APIs, real-time chat, and event-driven features** — built from scratch with **no boilerplate**. Users can sign up, log in, manage personal notes, and chat in real time.

---

## 📑 Table of Contents

1. [Overview](#-overview)
2. [Features](#-features)
3. [Tech Stack](#-tech-stack)
4. [Project Structure](#-project-structure)
5. [Setup & Installation](#-setup--installation)
6. [Environment Variables](#-environment-variables)
7. [API Reference](#-api-reference)
   - [Auth Endpoints](#-auth-endpoints)
   - [Notes Endpoints](#-notes-endpoints)
8. [Postman Screenshots (Proof of Execution)](#-postman-screenshots-proof-of-execution)
9. [Real-Time Chat (Socket.IO)](#-real-time-chat-socketio)


---

## 📖 Overview

This project is a **secure backend platform** built to demonstrate core backend security and real-time communication using **Node.js + Express + MongoDB + Socket.IO**.

It implements:
- **Stateless authentication** with JWT tokens
- **Password hashing** with bcrypt (10 salt rounds)
- **Protected routes** via custom middleware
- **Role-Based Access Control (RBAC)** for `user` vs `admin`
- **A full Notes CRUD API** scoped per user
- **Real-time bidirectional chat** with Socket.IO rooms
- **Event-driven logging** using Node's `EventEmitter`

---

## ✨ Features

| Feature | Implementation |
|---|---|
| 🔐 User Signup/Login | `bcryptjs` hashing + `jsonwebtoken` |
| 🛡 Protected Routes | Custom `protect` middleware |
| 👥 RBAC | `authorize(...roles)` middleware |
| 📝 Notes CRUD | Create / Read / Update / Delete (owner-scoped) |
| 💬 Real-Time Chat | Socket.IO with `general` room broadcasting |
| 🔔 Event-Driven Logs | Node.js `EventEmitter` (`events/notifier.js`) |
| ⚙️ Env Management | `dotenv` with `.env` file |
| 🚫 No Boilerplate | All auth logic written from scratch |

---

## 🛠 Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Runtime | **Node.js** | Server-side JS |
| Framework | **Express.js** | Routing + middleware |
| Database | **MongoDB + Mongoose** | Data persistence |
| Auth | **jsonwebtoken**, **bcryptjs** | Tokens + hashing |
| Real-Time | **Socket.IO** | WebSocket communication |
| Config | **dotenv** | Secret management |
| Events | **Node `events`** | Pub/sub logging |

> **Restrictions respected:** No passport.js, no Auth0, no pre-built boilerplate. Only the libraries listed in the lab brief are used.

---

---

## 📸 API Execution Proofs (Postman Screenshots)

Here are the screenshots demonstrating the successful execution of all APIs.

### 1️ User Signup (`POST /api/auth/signup`)
*Status: 201 Created*
![Signup Screenshot](Screenshot/signup.png)


### 2 Notes Blocked (No Token) (`GET /api/notes`)
*Status: 403 Forbidden*
![Notes Blocked Screenshot](Screenshot/No_token.png)

### 3 Create Note (With Token) (`POST /api/notes`)
*Status: 201 Created*
![Create Note Screenshot](Screenshot/Add_notes.png)

### 4 Get All Notes (With Token) (`GET /api/notes`)
*Status: 200 OK*
![Get Notes Screenshot](Screenshot/get_Notes.png)


### 5 Chatbot
*Status: Success*
![SocketIO chat Screenshot](Screenshot/chat.png)

---
