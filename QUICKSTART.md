# CipherStudio - Quick Start Guide

Get CipherStudio up and running in 5 minutes!

## 🚀 Quick Start

### Option 1: Frontend Only (LocalStorage)

1. **Install Dependencies**
```bash
cd frontend
npm install
```

2. **Start the App**
```bash
npm start
```

3. **Open Browser**
   - Go to http://localhost:3000
   - Start coding!

### Option 2: Full Stack (Frontend + Backend)

#### Step 1: Backend Setup

1. **Install MongoDB**
   - Local: [mongodb.com/download](https://www.mongodb.com/try/download/community)
   - Cloud: [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) (Free tier)

2. **Configure Backend**
```bash
cd backend
npm install
cp .env.example .env
```

3. **Update .env file**
```env
MONGODB_URI=mongodb://localhost:27017/cipherstudio
# Or for Atlas:
# MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/cipherstudio
PORT=5000
```

4. **Start Backend**
```bash
npm start
```

Backend running at: http://localhost:5000

#### Step 2: Frontend Setup

1. **Install Dependencies**
```bash
cd frontend
npm install
```

2. **Configure Frontend**
```bash
cp .env.example .env
```

3. **Update .env file**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. **Start Frontend**
```bash
npm start
```

Frontend running at: http://localhost:3000

## ✨ First Steps

### Create a New File
1. Click the "+" button in the sidebar
2. Enter filename: `MyComponent.js`
3. Write your React code!

### Example Component
```jsx
import React from 'react';

function MyComponent() {
  return (
    <div>
      <h1>Hello CipherStudio!</h1>
      <p>Start building your React apps.</p>
    </div>
  );
}

export default MyComponent;
```

### Save Your Project
- **Auto-save**: Enabled by default
- **Manual save**: Click "Save" in toolbar

### Change Views
- **Editor**: Focus on coding
- **Split**: Editor + Preview
- **Preview**: See output only

### Switch Themes
- Click the sun/moon icon in the toolbar

## 📁 Project Structure

```
cipherstudio/
├── frontend/        # React app
├── backend/         # Node.js API
└── README.md        # Full documentation
```

## 🛠️ Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm start
```

### MongoDB Connection Error
- Check if MongoDB is running
- Verify connection string in `.env`
- For Atlas: whitelist your IP address

### API Not Working
- Ensure backend is running
- Check `REACT_APP_API_URL` in frontend `.env`
- Open browser console for errors

## 📚 Next Steps

1. Read the [README.md](README.md) for full documentation
2. Check [DEPLOYMENT.md](DEPLOYMENT.md) to deploy to production
3. Explore the codebase structure

## 🎯 Features to Try

- ✅ Create multiple files
- ✅ Write React components
- ✅ See live preview
- ✅ Save and reload projects
- ✅ Switch themes
- ✅ Rename/delete files
- ✅ Toggle auto-save

## 💡 Tips

1. **Default Files**: You start with App.js, index.js, and styles.css
2. **File Types**: Supports .js, .jsx, .css, .json
3. **Hot Reload**: Changes reflect immediately in preview
4. **LocalStorage**: Projects saved in browser automatically
5. **Theme Persistence**: Your theme preference is saved

## 🆘 Need Help?

- Check [README.md](README.md)
- Review [DEPLOYMENT.md](DEPLOYMENT.md)
- Open an issue on GitHub

Happy coding! 🎉

