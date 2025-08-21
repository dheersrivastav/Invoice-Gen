# Invoice Management System

A simple web app for managing invoices with login/signup and product management.

## What You Need

- Node.js (version 16+)
- Internet connection

## Quick Setup

### 1. Download the Project
```bash
git clone <your-repo-url>
cd INVOICE
```

### 2. Setup Backend
```bash
cd Backend
npm install
npm run dev
```
Backend runs on: http://localhost:4000

### 3. Setup Frontend (New Terminal)
```bash
cd Frontend
npm install
npm run dev
```
Frontend runs on: http://localhost:5173

### 4. Open Your Browser
Go to: http://localhost:5173

## That's It!

Your app is now running. You can:
- Register a new account
- Login with your account
- Add products
- Manage invoices

## If Something Goes Wrong

**Backend won't start?**
- Make sure you're in the Backend folder
- Try: `npm install` again

**Frontend won't start?**
- Make sure you're in the Frontend folder
- Try: `npm install` again

**Can't connect to database?**
- Check your internet connection
- The database is already configured

**Port already in use?**
```bash
# Kill the process and try again
npx kill-port 4000
npx kill-port 5173
```

## Project Structure
```
INVOICE/
├── Backend/     # Server code
├── Frontend/    # Website code
└── README.md    # This file
```

## Tech Used
- Frontend: React + TypeScript + Tailwind CSS
- Backend: Node.js + Express + MongoDB
- Database: MongoDB Atlas (cloud)

---
Made by Dheer Srivastav