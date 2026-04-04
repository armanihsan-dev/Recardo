# 🎥 Recardoo - Screen Recording & Video Sharing Platform

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC)
![License](https://img.shields.io/badge/License-MIT-green)

## 🤖 Introduction

Recardoo is a full-stack screen recording and video sharing platform built with Next.js. It supports user authentication, screen recording, video upload, private/public sharing, AI-generated transcripts, and metadata display for easy discovery.

> 💬 If you need help, check the project docs or contact the community for support.

## ⚙️ Tech Stack

| Technology        | Purpose                                           |
| ----------------- | ------------------------------------------------- |
| **Next.js**       | UI framework with fast rendering and app routing  |
| **TypeScript**    | Static typing for safer code and better tooling   |
| **Tailwind CSS**  | Utility-first styling for responsive design       |
| **Better Auth**   | Authentication provider with secure login support |
| **Drizzle ORM**   | Type-safe database access and migrations          |
| **Neon Postgres** | Serverless PostgreSQL database                    |
| **Bunny.net**     | CDN, storage, and video delivery                  |
| **Arcjet**        | Security, bot protection, and rate limiting       |

## 🔋 Features

- ✅ User authentication with Better Auth and Google sign-in
- ✅ Screen recording directly in the browser
- ✅ Video upload with public/private sharing options
- ✅ AI-generated transcripts for uploaded videos
- ✅ Video metadata access (ID, URL, title, description)
- ✅ Share videos via unique links
- ✅ Search videos with a responsive search bar
- ✅ Responsive UI built with Tailwind CSS
- ✅ Secure database access with Drizzle ORM

## 🚀 Getting Started

### Prerequisites

- Node.js v18 or later
- npm
- Git

### Install Locally

```bash
git clone https://github.com/armanihsan-dev/Recardo.git
cd Recardo
npm install
```

### Environment Variables

Create a `.env` file in the project root and add the following values:

```env
# Next.js
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# Database
DATABASE_URL_POSTGRES=your_neon_postgres_url

# Better Auth
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Bunny.net
BUNNY_STORAGE_ACCESS_KEY=your_bunny_storage_key
BUNNY_LIBRARY_ID=your_bunny_library_id
BUNNY_STREAM_ACCESS_KEY=your_bunny_stream_key

# Arcjet
ARCJET_API_KEY=your_arcjet_api_key
```

### Run the App

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## 📁 Project Structure

```text
Recardo/
├── app/            # Next.js app router and pages
├── components/     # Reusable UI components
├── constants/      # Shared constants
├── drizzle/        # Database schema and config
├── fonts/          # Font configuration
├── lib/            # Utilities, auth, hooks, and actions
├── public/         # Static assets
├── styles/         # Global styles and CSS
├── README.md       # Project documentation
├── package.json    # Project scripts and dependencies
└── next.config.ts  # Next.js configuration
```

## 🛠️ Notes

- Use `npm install` after any dependency changes.
- Update `.env` values before running the app.
- The app depends on external services like Better Auth, Bunny.net, Neon Postgres, and Arcjet.

## 📄 License

This project is licensed under the MIT License.
