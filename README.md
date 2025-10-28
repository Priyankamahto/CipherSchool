# 🔒 CipherStudio

A browser-based React IDE where users can write, run, and preview React code in real-time. Built with React, Sandpack, Node.js, and MongoDB.

![CipherStudio](https://img.shields.io/badge/CipherStudio-IDE-blue)

## ✨ Features

### Core Features
- 📁 **File Management**: Create, delete, rename, and organize project files
- 💻 **Live Code Editor**: Integrated Sandpack editor with syntax highlighting
- 👁️ **Live Preview**: Real-time preview of React applications
- 💾 **Save & Load**: Save projects locally and reload them later
- 🎨 **Theme Switcher**: Toggle between dark and light themes
- ⚡ **Auto-save**: Automatic project saving (toggleable)
- 📱 **Responsive Design**: Works on desktop and tablet screens

### View Modes
- **Editor Only**: Focus on coding
- **Preview Only**: Focus on output
- **Split View**: See both editor and preview side-by-side

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/cipherstudio.git
cd cipherstudio
```

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB connection string
npm start
```

3. **Frontend Setup**
```bash
cd frontend
npm install
npm start
```

The application will be running at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

### Quick run (development)

From the project root you can start both frontend and backend in development mode with one command:

```powershell
cd 'c:\Users\DELL\OneDrive\Desktop\CIPHER'
npm run dev
```

This uses `concurrently` to run the frontend (`react-scripts start`) and backend (`nodemon server.js`) together. Frontend is served at http://localhost:3000 and backend at http://localhost:5000 by default.

## 📖 Usage

### Creating a New File
1. Click the "+" button in the file manager
2. Enter a filename (e.g., `MyComponent.js`)
3. Start coding!

### Saving Your Project
- **Auto-save**: Enabled by default, saves after 2 seconds of inactivity
- **Manual Save**: Click the "Save" button in the toolbar

### Switching Views
Use the view buttons in the toolbar:
- **Code Icon**: Editor only
- **Split Icon**: Both editor and preview
- **Eye Icon**: Preview only

### Changing Themes
Click the sun/moon icon in the toolbar to toggle between dark and light themes.

## 🏗️ Project Structure

```
cipherstudio/
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/    # UI components
│   │   ├── services/     # API services
│   │   └── App.js        # Main app component
│   └── package.json
├── backend/               # Node.js backend
│   ├── server.js         # Express server
│   └── package.json
└── README.md
```

## 🛠️ Tech Stack

### Frontend
- **React**: UI framework
- **Sandpack**: Code execution and live preview
- **React Icons**: Icon library
- **CSS3**: Styling

### Backend
- **Node.js**: Runtime
- **Express**: Web framework
- **MongoDB**: Database
- **Mongoose**: ODM

## 📁 Project Structure

```
cipherstudio/
├── frontend/              # React frontend application
│   ├── src/
│   │   ├── components/   # UI components (IDE, FileManager, Toolbar)
│   │   ├── services/     # API service layer
│   │   ├── App.js        # Main application component
│   │   ├── index.js      # Entry point
│   │   └── index.css     # Global styles
│   └── public/
├── backend/               # Node.js backend API
│   ├── server.js         # Express server
│   └── package.json
├── README.md              # This file
├── QUICKSTART.md          # Quick start guide
├── DEPLOYMENT.md          # Deployment instructions
├── FEATURES.md            # Feature documentation
└── CONTRIBUTING.md        # Contribution guidelines
```

## 📚 API Reference

### Projects Endpoints

#### Create Project
```http
POST /api/projects
Content-Type: application/json

{
  "projectId": "project-123",
  "userId": "user-1",
  "title": "My Project",
  "files": [...]
}
```

#### Get Project
```http
GET /api/projects/:projectId
```

#### Update Project
```http
PUT /api/projects/:projectId
Content-Type: application/json

{
  "files": [...],
  "title": "Updated Title"
}
```

#### Delete Project
```http
DELETE /api/projects/:projectId
```

## 🎯 Future Enhancements

- [ ] User authentication and authorization
- [ ] Project sharing and collaboration
- [ ] Code snippets library
- [ ] Export project as ZIP
- [ ] Import from GitHub
- [ ] Multiple language support
- [ ] Package management
- [ ] Git integration
- [ ] Deployment to hosting platforms

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Sandpack](https://sandpack.codesandbox.io/) for code execution
- [React](https://reactjs.org/) for the UI framework
- [CodeSandbox](https://codesandbox.io/) for inspiration



---

Made with ❤️ using React, Node.js, and MongoDB

