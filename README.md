# MERN Blog Application

A full-stack blogging application built with MongoDB, Express, React (Vite), and Node.js.

## Features
- Register, login, and logout with JWT authentication
- Browse, search, and view blog posts
- Create, edit, and delete your own posts
- Upload a cover image
- Add and delete comments
- View a user's posts
- Responsive layout

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas
- npm

## 1. Backend setup
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
Set `MONGO_URI` and a long random `JWT_SECRET` in `server/.env`.

## 2. Frontend setup
Open a second terminal:
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
Open the Vite URL printed in the terminal (usually http://localhost:5173).

## API
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/posts`
- `GET /api/posts/:id`
- `POST /api/posts` (authenticated; multipart form field `image`)
- `PUT /api/posts/:id` (owner only)
- `DELETE /api/posts/:id` (owner only)
- `POST /api/posts/:id/comments` (authenticated)
- `DELETE /api/posts/:id/comments/:commentId` (comment author or post owner)

## Notes
- Uploaded images are stored in `server/uploads`. For production, use object storage rather than local disk.
- This is a learning/portfolio starter. Before production deployment, add rate limiting, email verification, password reset, moderation, tests, and managed image storage.
- Never commit `.env`, database credentials, or real secrets. The included `.env.example` files are safe templates.
