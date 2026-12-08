# StageMatch AI

StageMatch AI is a full-stack web application designed to help students find internship opportunities that match their skills and career goals.

The platform allows users to upload their resumes, automatically extract skills, search internship opportunities, receive personalized recommendations, save favorites, and track applications.

---

## Project Features

### Authentication

- User registration
- User login
- JWT-based authentication
- Password hashing with bcrypt
- Email verification using Brevo

### Resume Management

- PDF resume upload
- Resume storage
- Skill extraction using pdf-parse

### Internship Search

- Internship search functionality
- Internship details page
- Filtering and keyword search
- France Travail API integration

### Recommendation System

- Automatic skill extraction
- Internship matching score calculation
- Personalized internship recommendations

### Favorites Management

- Save internship offers
- Remove internship offers from favorites
- Access favorite internships at any time

### Application Tracking

- Create applications
- Update application status
- Track application progress

### Profile Management

- View profile information
- Update profile details
- Change password

---

## Technology Stack

### Frontend

- React.js
- TypeScript
- Tailwind CSS
- shadcn/ui

### Backend

- Node.js
- Express.js

### Database

- PostgreSQL
- Prisma ORM

### Authentication

- JWT
- bcrypt

### File Upload Management

- Multer

### Resume Analysis

- pdf-parse

### External APIs

- France Travail API
- Brevo API

### Deployment

- Vercel (Frontend)
- Render (Backend)
- PostgreSQL on Render

---

## System Architecture

StageMatch AI follows a three-tier architecture:

Frontend (React.js)

↓

Backend (Node.js + Express.js)

↓

Database (PostgreSQL + Prisma)

External Services:

- France Travail API
- Brevo API

---

## Internship Matching Algorithm

The recommendation engine calculates a compatibility score based on the similarity between a student's skills and internship requirements.

### Formula

Matching Score =

(Number of Matching Skills / Total Required Skills) × 100

### Example

User Skills

- React
- Node.js
- PostgreSQL

Internship Required Skills

- React
- Node.js
- Docker

Calculation

2 matching skills / 3 required skills × 100

= 66.7%

Matching Score

67%

The recommendation engine ranks internship opportunities by descending score and displays the most relevant internships to the user.

---

## Project Structure

```text
stagematch-ai/

├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── services/
│
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── services/
│   └── prisma/
│
├── docs/
│
└── README.md
```

---

## Project Management

The project is managed using GitHub Projects.

### Board Columns

- Backlog
- To Do
- In Progress
- Testing
- Done

### Main Milestones

**Milestone 1 – Project Setup**

- GitHub Repository Setup
- React Configuration
- Express Configuration
- PostgreSQL Setup
- Prisma Configuration

**Milestone 2 – Authentication System**

- User Registration
- User Login
- JWT Authentication
- Email Verification

**Milestone 3 – Resume Management**

- Resume Upload
- Skill Extraction
- Skills Storage

**Milestone 4 – Internship Search**

- France Travail API Integration
- Internship Search
- Internship Details

**Milestone 5 – Recommendation System**

- Matching Algorithm
- Internship Recommendations

**Milestone 6 – Favorites and Applications**

- Favorites Management
- Application Tracking
- Profile Management

**Milestone 7 – Testing and Deployment**

- Application Testing
- Frontend Deployment
- Backend Deployment
- Documentation Review

---

## Deployment Strategy

### Frontend

Vercel

### Backend

Render

### Database

PostgreSQL hosted on Render

---

## Future Improvements

Potential future enhancements include:

- AI-powered recommendation engine
- Internship recommendation explanations
- Advanced search filters
- Resume improvement suggestions
- Cover letter generation
- Analytics dashboard

---

## Author

**Yamina Djenkal**

Portfolio Project

2026