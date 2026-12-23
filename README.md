# WorkFlow — Backend

REST API for **WorkFlow**, a team and task management system (DEPI graduation project).

Frontend: [work-flow-front-end](https://github.com/FaDy-88/work-flow-front-end)

## Features
- JWT authentication with three roles: Admin, Manager, Employee
- Employee management
- Projects and tasks with checklists, comments and progress tracking
- Leave requests and approvals
- Announcements and notifications
- Role-based dashboards

## Tech stack
Node.js · Express 5 · MongoDB (Mongoose) · Zod · JWT · Cloudinary

## Getting started
You need Node.js (20.19 or newer) and a MongoDB database.

```bash
npm install
cp .env.example .env   # then fill in the values
npm run dev            # or: npm start
```

The API runs on `http://localhost:5000/api`. Health check: `/api/health`.

## Environment variables
| Name | Required | Description |
|---|---|---|
| `MONGODB_URL` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Token secret (32+ characters in production) |
| `JWT_EXPIRES_IN` | No | Default `7d` |
| `PORT` | No | Default `5000` |
| `CLIENT_URL` | No | Allowed frontend origins, comma separated |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | For photo uploads | Cloudinary account |

## Demo data
```bash
npm run seed
```
Creates demo accounts, projects and tasks for local testing. The login details are in `scripts/seed.js`.
Running `node scripts/seed.js --reset` **deletes existing data** first.

## Roles
| Action | Admin | Manager | Employee |
|---|:-:|:-:|:-:|
| Manage employees | ✅ | View only | ❌ |
| Create projects and tasks | ✅ | ✅ | ❌ |
| Update own task status and checklist | ✅ | ✅ | ✅ |
| Request leave | ✅ | ✅ | ✅ |
| Review leave requests | ✅ | ✅ | ❌ |
| Post announcements | ✅ | ✅ | ❌ |

## Main endpoints
All routes are under `/api`: `/auth`, `/users`, `/projects`, `/tasks`, `/leaves`, `/announcements`, `/notifications`, `/dashboard`.
