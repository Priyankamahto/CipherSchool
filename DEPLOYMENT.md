# CipherStudio Deployment Guide

This guide will help you deploy CipherStudio to production.

## Architecture

```
┌─────────────────┐
│   Frontend      │
│   (Vercel)      │
│   React App     │
└────────┬────────┘
         │
         │ API Calls
         │
┌────────▼────────┐
│   Backend       │
│   (Render)      │
│   Express API   │
└────────┬────────┘
         │
         │ Data Storage
         │
┌────────▼────────┐
│   MongoDB       │
│   (Atlas)       │
└─────────────────┘
```

## Frontend Deployment (Vercel)

### Prerequisites
- GitHub account
- Vercel account

### Steps

1. **Push your frontend code to GitHub**
```bash
cd frontend
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/cipherstudio-frontend.git
git push -u origin main
```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure build settings:
     - Framework Preset: Create React App
     - Root Directory: `frontend`
     - Build Command: `npm run build`
     - Output Directory: `build`

3. **Set Environment Variables**
   - In Vercel project settings, add:
     - `REACT_APP_API_URL`: Your backend API URL (e.g., `https://your-backend.onrender.com/api`)

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete

## Backend Deployment (Render)

### Prerequisites
- GitHub account
- Render account
- MongoDB Atlas account

### Steps

1. **Set up MongoDB Atlas**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free cluster
   - Create a database user
   - Get your connection string
   - Whitelist Render's IP address (or use 0.0.0.0/0 for testing)

2. **Push backend code to GitHub**
```bash
cd backend
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/cipherstudio-backend.git
git push -u origin main
```

3. **Deploy to Render**
   - Go to [render.com](https://render.com)
   - Click "New +" > "Web Service"
   - Connect your GitHub repository
   - Configure:
     - Name: `cipherstudio-api`
     - Environment: Node
     - Build Command: `npm install`
     - Start Command: `npm start`
     - Root Directory: `backend`

4. **Set Environment Variables**
   - Add these in Render dashboard:
     - `MONGODB_URI`: Your MongoDB connection string
     - `PORT`: `5000`
     - `NODE_ENV`: `production`

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete

## Alternative: Railway Deployment

### Backend on Railway

1. **Create Account**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Deploy**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Select your backend repository
   - Railway will auto-detect Node.js

3. **Configure**
   - Add environment variables:
     - `MONGODB_URI`
     - `PORT`
   - Railway provides a public URL automatically

## Alternative: Cyclic Deployment

### Backend on Cyclic

1. **Create Account**
   - Go to [cyclic.sh](https://cyclic.sh)
   - Sign up with GitHub

2. **Deploy**
   - Connect your GitHub repository
   - Select the `backend` folder
   - Cyclic will auto-deploy

3. **Configure**
   - Add environment variables in dashboard
   - Get your API URL from Cyclic

## Environment Variables Reference

### Frontend (.env)
```env
REACT_APP_API_URL=https://your-backend.onrender.com/api
```

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cipherstudio
NODE_ENV=production
```

## Post-Deployment

1. **Update Frontend API URL**
   - Update `REACT_APP_API_URL` in Vercel to point to your deployed backend

2. **Test the Deployment**
   - Visit your frontend URL
   - Test creating and saving projects
   - Check browser console for errors

3. **Monitor**
   - Vercel provides analytics and logs
   - Render/Railway provides logs in dashboard
   - MongoDB Atlas provides database metrics

## Troubleshooting

### Frontend Issues
- Build fails: Check build logs in Vercel
- API calls fail: Verify `REACT_APP_API_URL` is correct
- CORS errors: Ensure backend allows your frontend domain

### Backend Issues
- Connection errors: Check MongoDB connection string
- Port issues: Ensure PORT environment variable is set
- API not responding: Check Render/Railway logs

## Cost Estimates

- **Vercel**: Free tier (good for personal projects)
- **Render**: Free tier available
- **Railway**: $5/month after free credits
- **MongoDB Atlas**: Free tier (512MB storage)
- **Cyclic**: Free tier available

## Security Considerations

1. **MongoDB**
   - Use strong database credentials
   - Whitelist only necessary IPs
   - Enable MongoDB authentication

2. **API**
   - Add rate limiting
   - Implement authentication (future feature)
   - Use HTTPS (enabled by default on all platforms)

3. **Environment Variables**
   - Never commit `.env` files
   - Use secure environment variable storage

## Support

For issues or questions:
- Check the main README.md
- Open an issue on GitHub
- Review platform-specific documentation

