# CipherStudio - Complete Setup Guide

This is a comprehensive setup guide for the CipherStudio project.

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Prerequisites](#prerequisites)
3. [Installation](#installation)
4. [Configuration](#configuration)
5. [Running the Application](#running-the-application)
6. [Testing](#testing)
7. [Deployment](#deployment)
8. [Troubleshooting](#troubleshooting)

## 📖 Project Overview

CipherStudio is a browser-based React IDE that allows users to:
- Write and edit React code in the browser
- Create and manage multiple files
- See live preview of React applications
- Save and load projects
- Switch between dark and light themes
- Use split view for coding and preview

## ✅ Prerequisites

### Required Software
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download](https://git-scm.com/)

### Required Accounts (for deployment)
- **GitHub** - [Sign up](https://github.com/)
- **MongoDB Atlas** - [Sign up](https://www.mongodb.com/cloud/atlas)
- **Vercel** (frontend) - [Sign up](https://vercel.com/)
- **Render/Railway** (backend) - [Sign up](https://render.com/) or [Sign up](https://railway.app/)

## 🔧 Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/cipherstudio.git
cd cipherstudio
```

### Step 2: Install Dependencies

#### Frontend
```bash
cd frontend
npm install
```

#### Backend
```bash
cd ../backend
npm install
```

## ⚙️ Configuration

### Backend Configuration

1. **Create `.env` file in backend directory**
```bash
cd backend
cp .env.example .env
```

2. **Edit `.env` file**
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cipherstudio
NODE_ENV=development
```

3. **Get MongoDB URI from MongoDB Atlas**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free cluster
   - Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password
   - Replace `<dbname>` with `cipherstudio`

### Frontend Configuration

1. **Create `.env` file in frontend directory**
```bash
cd ../frontend
cp .env.example .env
```

2. **Edit `.env` file**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

For production:
```env
REACT_APP_API_URL=https://your-backend.onrender.com/api
```

## 🚀 Running the Application

### Development Mode

#### Terminal 1 - Backend
```bash
cd backend
npm start
```
Backend runs on: http://localhost:5000

#### Terminal 2 - Frontend
```bash
cd frontend
npm start
```
Frontend runs on: http://localhost:3000

### Quick Start (Using Concurrently)

From the root directory:
```bash
npm run dev
```

This starts both frontend and backend simultaneously.

## 🧪 Testing

### Test Backend API

1. **Health Check**
```bash
curl http://localhost:5000/api/health
```

2. **Create Project**
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "projectId": "test-project",
    "files": [{"name": "App.js", "content": "export default App;", "id": "1"}]
  }'
```

3. **Get Project**
```bash
curl http://localhost:5000/api/projects/test-project
```

### Test Frontend

1. Open http://localhost:3000
2. Create a new file
3. Write some React code
4. Check if preview updates
5. Save project
6. Refresh page
7. Project should reload

## 📦 Deployment

### Frontend to Vercel

1. **Push to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Deploy to Vercel**
   - Go to vercel.com
   - Import GitHub repository
   - Configure:
     - Framework: Create React App
     - Root Directory: `frontend`
   - Add environment variable:
     - `REACT_APP_API_URL`: Your backend URL
   - Deploy

### Backend to Render

1. **Push to GitHub** (separate repo or monorepo)
2. **Deploy to Render**
   - Go to render.com
   - New Web Service
   - Connect GitHub repository
   - Configure:
     - Root Directory: `backend`
     - Build Command: `npm install`
     - Start Command: `npm start`
   - Add environment variables:
     - `MONGODB_URI`
     - `PORT`
     - `NODE_ENV=production`
   - Deploy

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

## 🔍 Troubleshooting

### Port Already in Use

**Error**: `Port 3000 is already in use`

**Solution**:
```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
PORT=3001 npm start
```

### MongoDB Connection Error

**Error**: `MongooseError`

**Solution**:
1. Check MongoDB URI in `.env`
2. Verify username and password
3. Whitelist your IP in MongoDB Atlas
4. Check network connection

### CORS Error

**Error**: `Access to fetch blocked by CORS`

**Solution**:
- Backend already has CORS enabled
- Check `REACT_APP_API_URL` in frontend `.env`
- Ensure backend is running

### Module Not Found

**Error**: `Cannot find module`

**Solution**:
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

**Error**: Build fails on Vercel

**Solution**:
1. Check build logs in Vercel dashboard
2. Verify `package.json` scripts
3. Ensure all dependencies are listed
4. Check for syntax errors

## 📞 Support

- **Documentation**: See [README.md](README.md)
- **Quick Start**: See [QUICKSTART.md](QUICKSTART.md)
- **Features**: See [FEATURES.md](FEATURES.md)
- **Issues**: Open an issue on GitHub

## ✨ Next Steps

1. Read [QUICKSTART.md](QUICKSTART.md) for quick setup
2. Explore the codebase
3. Test the features
4. Deploy to production
5. Share your creation!

## 📚 Additional Resources

- [React Documentation](https://reactjs.org/)
- [Sandpack Documentation](https://sandpack.codesandbox.io/)
- [Express Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Vercel Documentation](https://vercel.com/docs)
- [Render Documentation](https://render.com/docs)

---

Happy coding with CipherStudio! 🎉

