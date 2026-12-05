# CommunityHub

A full-stack community platform built with React, Express, and MongoDB. Users can register, login, create posts, like, comment, and connect with the community.

## Live Demo
- **Frontend:** https://iyf-s12-communityhub-team-gracewamb.vercel.app/
- **Backend API:** https://iyf-s12-communityhub-team-gracewambui0432.onrender.com/
- **API Base URL:** https://iyf-s12-communityhub-team-gracewambui0432.onrender.com/api

## Team

| Name | GitHub | Role |
| --- | --- | --- |
| Grace Wambui | @gracewambui0432 | Team Lead |
| Claire Gakuru | @gakuruclaire39-cmd | Developer |

See `CONTRIBUTORS.md` for full contribution details.

## Features
- User registration and authentication with JWT
- Create, edit, delete posts
- Like and comment on posts
- Protected routes - only logged-in users can create/edit/delete
- User-friendly error messages
- Loading states / spinners
- Responsive design - works on mobile, tablet, and desktop
- Search and filter posts

## Tech Stack
- **Frontend:** React, Vite, React Router, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT (JSON Web Token)
- **Deployment:** Vercel (Frontend), Render (Backend)
  
### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432.git
   cd iyf-s12-communityhub-team-gracewambui0432
   ```

2. Install backend dependencies
  ```
   cd backend
   npm install
  ```

3. Install frontend dependencies
   ```
   cd ../frontend
   npm install
   ```
   
  4.  Set up environment variablesBackend - backend/.env
    ```
    PORT=5000
   MONGO_URI=your_mongodb_atlas_uri
   JWT_SECRET=your_jwt_secret
   ```

5. Frontend - frontend/.env
  ```
  VITE_API_URL=https://iyf-s12-communityhub-team-gracewambui0432.onrender.comRun development servers
  ```

6. Terminal 1 - Backend
```
  cd backend
   npm run dev
```
  7. Terminal 2 - Frontend
```
  cd frontend
   npm run dev
```
   Frontend will run on http://localhost:5173
   Backend will run on http://localhost:5000


## API Endpoints

### Auth
| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Register user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |

### Posts
| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| GET | `/api/posts` | Get all posts | No |
| GET | `/api/posts/:id` | Get single post | No |
| POST | `/api/posts` | Create post | Yes |
| PUT | `/api/posts/:id` | Update post | Yes |
| DELETE | `/api/posts/:id` | Delete post | Yes |

### Comments & Likes
| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| POST | `/api/posts/:id/like` | Like / Unlike post | Yes |
| POST | `/api/posts/:id/comments` | Add comment | Yes |
| DELETE | `/api/posts/:id/comments/:commentId` | Delete comment | Yes |

## Project Structure
```
community-hub/
├── backend/
│   ├── exercises/
│   ├── src/
│   ├── .env.example
│   ├── .gitignore
│   ├── package-lock.json
│   ├── package.json
│   ├── server.js
│   └── sql-demo.js
├── frontend/
│   ├── public/
│   ├── src/
│   ├── .gitignore
│   ├── .oxlintrc.json
│   ├── README.md
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── CONTRIBUTORS.md
├── README.md
├── package-lock.json
└── package.json
```

## How We Work

We do not push directly to main. Main is protected and needs a PR and 1 approval.
We create a branch, make a change, open a PR, review each other, then merge.

## 18.4 Accessibility Audit

**Lighthouse Report - Before Fix:**
- Accessibility: 87
- Best Practices: 100
- Performance: 44
- SEO: 82

**Fixes I Made:**
- Added visible focus outline for keyboard users (`:focus-visible`)
- Added `<label>` and `aria-label` to Search input (this was the main issue)
- Added skip link for keyboard navigation
- Added `<main>` landmark for screen readers
- Added auto-fix for images missing alt text and buttons missing names
- Fixed color contrast to meet WCAG AA

**Lighthouse Report - After Fix:**
- Accessibility: 93
- Best Practices: 100
