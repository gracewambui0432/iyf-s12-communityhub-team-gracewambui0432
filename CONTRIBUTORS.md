# Contributors

Week 8 - CommunityHub - IYF Season 12
We each wrote our own part in our own PR.

---

## Grace Wambui
- GitHub: https://github.com/gracewambui0432
- Role: Team Lead

### My Feature - I own this end-to-end
Profiles

### What I Did - Week 8
- Created team repo `iyf-s12-communityhub-team-gracewambui0432` with README + Node .gitignore
- Added Claire as collaborator and protected `main` (PR + 1 approval)
- Scaffolded frontend: `npm create vite@latest frontend -- --template react`
- Deleted Vite demo README and `src/assets`, replaced demo App.jsx with `<h1>CommunityHub</h1>`
- Ran `npm run build` to confirm it works
- Built App.jsx layout and posts state with `useState`
- Built Header in `frontend/src/components/Header.jsx`
- Built Footer in `frontend/src/components/Footer.jsx`
- Opened GitHub Issues for: profiles, posts, comments, auth

### My Exercises
- All in `frontend/src/exercises/gracewambui0432/`
- 15.1 Intro.jsx
- 15.2 Header, Footer, PostCard, Button, Sidebar
- 15.3 PostCard with props, PostList with map + key
- 15.4 Card with children, Layout
- 16.1 Counter, Toggle, UserForm
- 16.2 EventExamples, ContactForm
- 16.3 TodoList
- 16.4 Lifting state up

### Helper + Tests
- Helper in `frontend/src/utils/helpers.js`
- Tests in `frontend/src/utils/helpers.test.js` - 3+ tests, `npm test` passes

### PRs I Opened
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/12
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/15

### PRs I Reviewed
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/13
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/14


## Claire Wairimu
- GitHub: https://github.com/gakuruclaire39-cmd
- Role: Frontend Developer

### My Feature - I own this end-to-end
Posts

### What I Did - Week 8
- Built PostList in `frontend/src/components/PostList.jsx` - shows posts from state with `.map()` + `key`
- Built CreatePost in `frontend/src/components/CreatePost.jsx` - form adds new post, no direct mutation
- Built PostCard in `frontend/src/components/PostCard.jsx` - props: title, excerpt, author, date
- Built Sidebar in `frontend/src/components/Sidebar.jsx`
- Built Button in `frontend/src/components/Button.jsx` - defaults: text, variant, size
- Helped with App.jsx layout and styling
- All work on feature branches, never pushed to `main`

### My Exercises
- All in `frontend/src/exercises/gakuruclaire39-cmd/`
- 15.1 Intro.jsx - name, 3 paragraphs, current date, message based on time of day
- 15.2 Header, Footer, PostCard, Button, Sidebar
- 15.3 PostCard with props, Button with defaults, PostList with map
- 15.4 Card with children, Layout, UserGreeting
- 16.1 Counter, Toggle, UserForm with useState
- 16.2 EventExamples, ContactForm
- 16.3 TodoList - add, toggle, delete
- 16.4 Lifting state up

### Helper + Tests
- Helped with helper in `frontend/src/utils/helpers.js`
- Tests in `frontend/src/utils/helpers.test.js` - 3+ tests, `npm test` passes in `frontend/`

### PRs I Opened
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/13
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/14

### PRs I Reviewed
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/12
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/15

### Issues I Closed
https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/issues/5

## How We Work
- Every change: branch -> PR -> teammate review -> merge. Never push to `main`.
- Each person owns at least one feature.
- Exercises in `frontend/src/exercises/<username>/`, one branch per exercise.
- Function components + `useState` only. No class components.
- Components in `src/components/`.

##   Week 9 - CommunityHub

## Grace Wambui
### What I Did - Week 9
Lesson 18 - I own this end-to-end

- All in frontend/src/exercises/gracewambui0432/
- 18.1 Custom Hooks - useLocalStorage, useToggle, useForm with values / errors / touched / handleChange / handleBlur / reset
- 18.2 Styling - Button.module.css + Button.jsx, Tailwind setup, Card + Button with Tailwind variants
- 18.3 Component Library - src/components/shared/ Button / Input / Card / Modal / Avatar + index.js export all
- 18.4 Accessibility Audit - Lighthouse Accessibility before / after score in README, keyboard, labels, alt text, contrast, focus visible

### Mini Project - My Split - Routing, Pages & Layout
- src/App.jsx - I OWN IT - all Routes
- src/pages/Home.jsx - welcome + recent 3 posts
- src/pages/PostDetail.jsx - single post view
- src/pages/CreatePost.jsx - page wrapper
- src/components/Post/CreatePostForm.jsx - form + validation
- src/pages/About.jsx
- src/components/Layout/Header.jsx - with navigation
- src/components/Layout/Footer.jsx
- src/components/Layout/Sidebar.jsx
- src/main.jsx - BrowserRouter check
- Styling - CSS Modules / Tailwind + responsive + design system

### PRs I Opened - Week 9
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/44
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/40

### PRs I Reviewed - Week 9
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/38
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/39

## Claire Wairimu

### What I Did - Week 9
Lesson 17 - I own this end-to-end

- 17.1 useEffect Hook - Counter with useEffect on mount / on count change / cleanup with setInterval, WindowSize with resize listener +  cleanup, ThemeToggle with localStorage sync
- 17.2 Data Fetching - PostList fetch from jsonplaceholder, loading + error + empty states, custom hook hooks/useFetch.js returning     data, loading, error }
- 17.3 React Router - Routes in App.jsx, Layout with Outlet + Link, dynamic route posts/:postId, PostDetail with useParams + fetch, Navigation with useNavigate + NavLink
- 17.4 Loading & Error States - LoadingSpinner.jsx, ErrorMessage.jsx with retry, PostList using both + No posts found state

### Mini Project - My Split - Data, Posts & Reusable UI
- src/hooks/useFetch.js - fetch from JSONPlaceholder
- src/hooks/useLocalStorage.js - save likes + new posts
- src/pages/Posts.jsx - all posts + search / filter
- src/components/Post/PostList.jsx
- src/components/Post/PostCard.jsx - with Like button
- src/components/shared/Button.jsx
- src/components/shared/Input.jsx
- src/components/shared/Card.jsx
- src/components/shared/LoadingSpinner.jsx
- src/components/shared/ErrorMessage.jsx

## PRs I Opened - Week 9
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/38
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/39

## PRs I Reviewed - Week 9
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/44
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/40

## Week 10: Backend Basics - Node.js & Express

### Grace Wambui (@gracewambui0432) - Team Lead
- **Lesson 19 Tasks:**
    - Task 19.1: Node.js Basics - hello.js, built-in modules
    - Task 19.2: Express Setup - server.js, basic routes
    - Task 19.3: Request & Response - params, query strings
    - Task 19.4: Building Posts API - full CRUD for posts
- **Daily Challenges (Grace):**
    - Day 1: Hello Server
    - Day 2: User API
    - Day 3: Query Filtering
    - Day 4: Logger Middleware
    - Day 5: Comments Endpoint
- Location: `backend/exercises/gracewambui0432/`

### PRs I Opened - Week 10
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/50
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/54

### PRs I Reviewed - Week 10
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/56
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/57


### Claire Gakuru (@gakuruclaire39-cmd)

### What I Did - Week 10
Lesson 20 - I own this end-to-end

- 20.1 Middleware - logger middleware, express.json / urlencoded / static, route-specific auth middleware
- 20.2 Error Handling - ApiError class, asyncHandler wrapper, error handling middleware, validatePost middleware
- 20.3 Organizing Code - modular structure: src/routes/, src/controllers/, src/middleware/, src/data/, src/app.js, server.js
- 20.4 Environment Variables - dotenv, .env / .env.example, PORT from process.env, .gitignore for .env

### Daily Challenges - Claire
- All in `backend/exercises/gakuruclaire39-cmd/daily-challenges/`
- Day 1: Hello Server - /, /about, /api/time
- Day 2: User API - GET /api/users, GET /api/users/:id, POST /api/users with validation
- Day 3: Query Filtering - ?author, ?search, ?page&limit, ?sort
- Day 4: Logger Middleware - logs method, URL, timestamp, response time, writes to log file
- Day 5: Comments Endpoint - GET /api/posts/:id/comments, POST comment, DELETE comment

### PRs I Opened - Week 10
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/56
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/57

### PRs I Reviewed - Week 10
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/50
- https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/54


## Week 11: Databases (SQL & NoSQL) & Authentication

### Grace Wambui (@gracewambui0432) - Team Lead
**Lesson 21 Tasks:**
- Task 21.1: MongoDB Setup - Atlas cluster, Mongoose, database connection
- Task 21.2: Mongoose Models - Post Model & Comment Model with validation, indexes
- Task 21.3: CRUD with Mongoose - pagination, search, sort, create, update, delete, like
- Task 21.4: Relationships - Posts with Comments, virtual populate
- Task 21.5: SQL Fundamentals (SQLite) - posts table, JOIN with users, SQL vs NoSQL

**Daily Challenges (Grace):**
- Day 1: Connect to MongoDB
- Day 2: User Registration
- Day 3: Protected Routes
- Day 4: User Profile
- Day 5: Authorization

**Location:** `backend/daily-challenges/` + `backend/exercises/gracewambui0432/`

**PRs I Opened - Week 11**
- [#64](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/64)
- [#65](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/65)

**PRs I Reviewed - Week 11**
- [#69](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/69)
- [#71](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/71)

### Claire Gakuru (@gakuruclaire39-cmd)
**What I Did - Week 11**
**Lesson 22 - I own this end-to-end**
- Task 22.1: User Model - User schema with bcrypt password hashing, email validation, role
- Task 22.2: Registration & Login - Register, login, getMe with JWT token generation
- Task 22.3: Auth Middleware - protect, optionalAuth, restrictTo middleware, protected routes
- Task 22.4: User-Post Relationship - Post author linked to User, only author can edit/delete
- Task 22.5: Security Hardening - Input validation, .env secrets, password hashing, generic login errors

**Daily Challenges - Claire**
All in `backend/daily-challenges/`
- Day 1: Connect to MongoDB - Atlas + test route
- Day 2: User Registration - email validation, password hashing, duplicate check, JWT
- Day 3: Protected Routes - verifies JWT, attaches user, 401 for invalid/missing token
- Day 4: User Profile - GET /api/users/me, PUT /api/users/me, GET /api/users/:id/posts
- Day 5: Authorization - only own posts, admin can edit any, proper error messages

**PRs I Opened - Week 11**
- [#69](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/69)
- [#71](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/71)

**PRs I Reviewed - Week 11**
- [#64](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/64)
- [#65](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/65)


## Week 12: Deployment & Final Project

### Grace Wambui (@gracewambui0432) - Team Lead

### What I Did - Week 12 Lesson 23 - I own this end-to-end

Task 23.1: Connect React to API - API service with auth headers, generic request, authAPI, postsAPI, commentsAPI
Task 23.2: Authentication Context - AuthProvider, useAuth, ProtectedRoute component
Task 23.3: Enable CORS - Installed cors, configured allowed origins, credentials, methods
Task 23.4: Environment Variables - Backend .env.example, Frontend .env.example, config validation
Task 23.5: Production Build - Built React for production, served static files from Express, updated package.json scripts

### PRs I Opened - Week 12
- [#90](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/90)
- [#82](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/82)


### PRs I Reviewed - Week 12
- [#85](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/85)
- [#86](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/86)
  

### Claire Gakuru (@gakuruclaire39-cmd)

### What I Did - Week 12 Lesson 24 - I own this end-to-end

Task 24.1: Deploy Backend to Render - Created Render web service, configured build/start commands, added environment variables
Task 24.2: Deploy Frontend to Vercel - Imported project, configured Vite, added VITE_API_URL, deployed
Task 24.3: Alternative - Full Deploy to Render - Build setup, served frontend from backend
Task 24.4: Health Check & Monitoring - Added /api/health endpoint, configured Render health check
Task 24.5: Final Polish - All CRUD works, auth works, protected routes, responsive design, no console errors, README updated

### PRs I Opened - Week 12
- [#85](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/85)
- [#86](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/86)
  
### PRs I Reviewed - Week 12
- [#90](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/90)
- [#82](https://github.com/gracewambui0432/iyf-s12-communityhub-team-gracewambui0432/pull/82)
